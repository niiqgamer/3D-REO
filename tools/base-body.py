"""Reduce the Meshy source in memory and rebuild bend rings before skinning.

Each level also gets its own UV layout and a tangent-space normal map baked
from the full 448k-triangle sculpt, so the light game mesh keeps the creases,
knuckles, toes and suit seams that decimation removes.
"""
import base64
import json
import math
from pathlib import Path

import bmesh
import bpy
import numpy as np
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
assert Path(bpy.data.filepath).name == 'REO_Master_Base_V01.blend'
source = bpy.data.objects['Mesh_0']
assert len(source.data.polygons) == 448540


def slice_joint(bm, center, normal, radius):
    # A bounded plane keeps the elbow cuts out of the torso and opposite arm.
    center = Vector(center)
    normal = Vector(normal).normalized()
    for delta in (-.036, 0, .036):
        plane = center + delta * normal
        faces = [f for f in bm.faces if (f.calc_center_median() - plane).length < radius]
        edges = {e for f in faces for e in f.edges}
        verts = {v for e in edges for v in e.verts}
        bmesh.ops.bisect_plane(bm, geom=faces + list(edges) + list(verts),
                               plane_co=plane, plane_no=normal, dist=.00035)


def encode(data):
    return base64.b64encode(data.tobytes()).decode('ascii')


def reduce_body(target):
    ob = source.copy()
    ob.data = source.data.copy()
    bpy.context.collection.objects.link(ob)
    bpy.context.view_layer.objects.active = ob
    modifier = ob.modifiers.new('Silhouette', 'DECIMATE')
    modifier.ratio = target / len(ob.data.polygons)
    bpy.ops.object.modifier_apply(modifier=modifier.name)
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    for s in (-1, 1):
        slice_joint(bm, (s*.114, -.008, -.37), (0, 0, 1), .101)
        slice_joint(bm, (s*.251, 0, .147), (s*.55, 0, -.835), .093)
    # Parallel rings keep the dye transition narrow even on long triangles.
    for height in (-.228, -.222, .408, .415):
        bmesh.ops.bisect_plane(bm, geom=list(bm.verts)+list(bm.edges)+list(bm.faces),
                               plane_co=(0,0,height), plane_no=(0,0,1), dist=.0004)
    bmesh.ops.triangulate(bm, faces=list(bm.faces))
    bmesh.ops.remove_doubles(bm, verts=list(bm.verts), dist=.0002)
    assert all(e.is_manifold and e.is_contiguous for e in bm.edges)
    bm.to_mesh(ob.data)
    bm.free()
    mesh = ob.data
    coords = np.empty((len(mesh.vertices), 3), dtype='f')
    mesh.vertices.foreach_get('co', coords.ravel())
    indices = np.empty(len(mesh.loops), dtype=np.int32)
    mesh.loops.foreach_get('vertex_index', indices)
    assert len(indices) == len(mesh.polygons)*3
    print('Base', len(mesh.polygons), 'triangles')
    return ob, dict(points=encode(np.round(coords * 30000).astype('<i2')),
                    faces=encode(indices.astype('<u2')))


def unwrap(ob):
    mesh = ob.data
    while mesh.uv_layers:
        mesh.uv_layers.remove(mesh.uv_layers[0])
    mesh.uv_layers.new(name='BakeUV')
    mesh.shade_smooth()
    for other in bpy.context.selected_objects:
        other.select_set(False)
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(78), island_margin=.006)
    bpy.ops.uv.pack_islands(margin=.004, rotate=True)
    bpy.ops.object.mode_set(mode='OBJECT')
    uv = np.empty(len(mesh.loops) * 2, dtype='f')
    mesh.uv_layers['BakeUV'].data.foreach_get('uv', uv)
    # Shrink the islands so the strip past FIT stays an untouched flat normal
    # that every non-body part of the field mesh samples.
    uv = np.clip(uv * FIT, 0, 1)
    mesh.uv_layers['BakeUV'].data.foreach_set('uv', uv)
    return uv


def bake_level(ob, lod, size):
    ob.data.materials.clear()
    mat = bpy.data.materials.new(f'BakeLOD{lod}')
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    node = nodes.new('ShaderNodeTexImage')
    ob.data.materials.append(mat)

    def target(name, color):
        img = bpy.data.images.new(name, size, size, alpha=False, float_buffer=False)
        img.colorspace_settings.name = 'Non-Color'
        img.generated_color = color
        node.image = img
        nodes.active = node
        return img

    bake = scene.render.bake
    bake.margin = max(2, size // 128)
    for other in bpy.context.selected_objects:
        other.select_set(False)
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    normal = target(f'normal{lod}', (.5, .5, 1, 1))
    bake.use_selected_to_active = True
    bake.cage_extrusion = .012
    bake.max_ray_distance = .04
    bake.normal_space = 'TANGENT'
    source.select_set(True)
    bpy.ops.object.bake(type='NORMAL')

    file = root / f'public/body-normal-{lod}.webp'
    normal.filepath_raw = str(file)
    normal.file_format = 'WEBP'
    scene.render.image_settings.quality = 92
    normal.save(filepath=str(file), quality=92)
    print('Normal map', file.name, size, 'px')


# Texels past FIT on either axis stay flat for clothes, hair and gear.
FIT = .97
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 4
# The last mesh leaves room in the field budget for clothes and hair.
levels = []
for lod, (target, size) in enumerate(zip((20100, 9220, 3420, 1300), (1024, 512, 256, 256))):
    ob, level = reduce_body(target)
    uv = unwrap(ob)
    bake_level(ob, lod, size)
    level['uvs'] = encode(np.round(uv * 65535).astype('<u2'))
    levels.append(level)
    bpy.data.objects.remove(ob)
(root / 'src/base-body.json').write_text(json.dumps(levels, indent=2)+'\n')
