"""Reduce the Meshy source in memory and rebuild bend rings before skinning."""
import base64
import json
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
    return dict(points=encode(np.round(coords * 30000).astype('<i2')),
                faces=encode(indices.astype('<u2')))


# The last mesh leaves room in the field budget for clothes and hair.
levels = [reduce_body(n) for n in (20100, 9220, 3420, 1300)]
(root / 'src/base-body.json').write_text(json.dumps(levels, indent=2)+'\n')
