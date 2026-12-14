"""Bake a local Meshy wig into head-local geometry for the avatar builder.

Usage: blender --background --factory-startup --python tools/wig.py -- 002
"""
import bmesh
import bpy
import json
import math
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
wig = (sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else ['001'])[0]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(root/f'models/hairs/{wig}.glb'))
obj, = [o for o in bpy.context.scene.objects if o.type == 'MESH']
bpy.context.view_layer.objects.active = obj
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.remove_doubles(threshold=.00001)
bpy.ops.object.mode_set(mode='OBJECT')

# Some Meshy exports keep the mannequin's bald head fused to the hair. It is one
# smooth surface, so flood it from the lowest face until a crease steeper than
# the given angle, where the strands leave the scalp, and delete it.
scalp = {'012': 35}
if wig in scalp:
    bm = bmesh.new()
    bm.from_mesh(obj.data)
    bm.normal_update()
    seed = min(bm.faces, key=lambda f: f.calc_center_median().z)
    head, todo = {seed}, [seed]
    while todo:
        for edge in todo.pop().edges:
            if len(edge.link_faces) == 2 and edge.calc_face_angle(10) <= math.radians(scalp[wig]):
                for face in edge.link_faces:
                    if face not in head:
                        head.add(face)
                        todo.append(face)
    print('Wig', wig, 'removed scalp faces', len(head))
    bmesh.ops.delete(bm, geom=list(head), context='FACES')
    bm.to_mesh(obj.data)
    bm.free()
mod = obj.modifiers.new('Mobile', 'DECIMATE')
mod.use_collapse_triangulate = True
levels = []
# Leaves room for every face, suit, skin and the held tablet under the field budgets.
for budget in (4200, 1780, 570):
    mod.ratio = budget / len(obj.data.polygons)
    bpy.context.view_layer.update()
    mesh = obj.evaluated_get(bpy.context.evaluated_depsgraph_get()).data
    assert len(mesh.loop_triangles) <= budget + 2
    points = []
    for v in mesh.vertices:
        x, y, z = obj.matrix_world @ v.co
        points.extend(round(a*10000) for a in (x,z,-y))
    levels.append([points,[i for tri in mesh.loop_triangles for i in tri.vertices]])
    print('Wig', wig, 'triangles', len(mesh.loop_triangles))
(root/f'src/wig-{wig}.json').write_text(json.dumps(levels,separators=(',',':'))+'\n')
