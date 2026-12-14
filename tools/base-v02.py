"""Turn the stylized Meshy body into src/base-v02.json for the game.

Run from the project root:
  blender --background --factory-startup --python tools/base-v02.py

The skeleton comes from src/base-v02-rig.json, the same profile that
skeleton() in src/explorer-rig.js reads, so the bind pose here and in the game
match. Blender's automatic (heat) weights replace the hand-written skinning
rules that V01 needed, and each level is decimated from the weighted 10K mesh
so the weights follow the reduction.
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
rig = json.loads((root / 'src/base-v02-rig.json').read_text())
K = rig['scale']
LEVELS = (7400, 3600, 1600)
UNIT = 6000  # Int16 steps per field unit

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(root / 'models/REO_MASTER_Base_V02-10k.glb'))
body = [o for o in bpy.data.objects if o.type == 'MESH'][0]
for o in list(bpy.data.objects):
    if o is not body and o.type != 'MESH':
        bpy.data.objects.remove(o)
body.parent = None
mw = body.matrix_world.copy()
body.data.transform(mw)
body.matrix_world.identity()
bm = bmesh.new()
bm.from_mesh(body.data)
bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
assert all(e.is_manifold for e in bm.edges)
bm.to_mesh(body.data)
bm.free()
body.data.materials.clear()
while body.data.uv_layers:
    body.data.uv_layers.remove(body.data.uv_layers[0])
body.data.shade_smooth()
zmin = min(v.co.z for v in body.data.vertices)


def raw(p):
    """Field units (Y up, +Z front, feet at 0) to the Meshy file (Z up, -Y front)."""
    x, y, z = p
    return Vector((x / K, -z / K, y / K + zmin))


# Joint positions, as skeleton(profile) places them.
hip = np.array([0, rig['hipHeight'], 0])
chest = hip + [0, .16, 0]
neck = chest + [0, rig['neck'], 0]
head = neck + [0, rig['headHeight'], rig['headZ']]
crown = np.array([0, (max(v.co.z for v in body.data.vertices) - zmin) * K, 0])
bones = {
    'hip': (hip - [0, .3, 0], hip + [0, .1, 0]),
    'chest': (chest, neck),
    'Neck': (neck, neck + (head - neck) * .45),
    'head': (neck + (head - neck) * .6, crown),
}
for s in (-1, 1):
    side = 'R' if s < 0 else 'L'
    cx, cy, cz = rig['clavicle']
    arm = chest + [s * (cx + rig['armX']), cy, cz]
    d = np.array([s * math.sin(rig['spread']), -math.cos(rig['spread']), 0])
    elbow = arm + d * rig['upper']
    hand = elbow + d * rig['fore']
    thigh = hip + [s * rig['hipX'], 0, rig['legZ']]
    shin = thigh - [0, rig['thighLength'], 0]
    foot = shin - [0, rig['shinLength'], 0]
    toe = foot + rig['toe']
    bones.update({
        f'arm{s}': (arm, elbow), f'elbow{s}': (elbow, hand),
        f'hand{s}': (hand, hand + d * rig['handLength']),
        f'thigh{s}': (thigh, shin), f'shin{s}': (shin, foot),
        f'foot{s}': (foot, toe), f'Toe_{side}': (toe, toe + [0, 0, .15]),
    })

arm_data = bpy.data.armatures.new('V02Rig')
armature = bpy.data.objects.new('V02Rig', arm_data)
bpy.context.collection.objects.link(armature)
bpy.context.view_layer.objects.active = armature
bpy.ops.object.mode_set(mode='EDIT')
for name, (a, b) in bones.items():
    e = arm_data.edit_bones.new(name)
    e.head, e.tail = raw(a), raw(b)
bpy.ops.object.mode_set(mode='OBJECT')

for o in bpy.context.selected_objects:
    o.select_set(False)
body.select_set(True)
armature.select_set(True)
bpy.context.view_layer.objects.active = armature
bpy.ops.object.parent_set(type='ARMATURE_AUTO')
names = list(bones)
groups = {g.index: g.name for g in body.vertex_groups}
unweighted = sum(1 for v in body.data.vertices if not v.groups)
print('Heat weights on', len(body.data.vertices), 'vertices,', unweighted, 'without weights')
assert unweighted == 0

# Dye zones the game recolours per outfit (fashion 0-3).
ZONES = ['head', 'trunk', 'upperarm', 'forearm', 'hand', 'thigh', 'shin', 'foot']
zone_of = {'head': 0, 'Neck': 0, 'chest': 1, 'hip': 1}
for s in (-1, 1):
    side = 'R' if s < 0 else 'L'
    zone_of.update({f'arm{s}': 2, f'elbow{s}': 3, f'hand{s}': 4, f'thigh{s}': 5,
                    f'shin{s}': 6, f'foot{s}': 7, f'Toe_{side}': 7})


def encode(a):
    return base64.b64encode(a.tobytes()).decode('ascii')


levels = []
for target in LEVELS:
    ob = body.copy()
    ob.data = body.data.copy()
    bpy.context.collection.objects.link(ob)
    for o in bpy.context.selected_objects:
        o.select_set(False)
    ob.select_set(True)
    bpy.context.view_layer.objects.active = ob
    mod = ob.modifiers.new('Reduce', 'DECIMATE')
    mod.ratio = target / len(ob.data.polygons)
    mod.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier=mod.name)
    me = ob.data
    pts, wts, zones = [], [], []
    for v in me.vertices:
        g = sorted(((e.weight, groups[e.group]) for e in v.groups if e.weight > 0), reverse=True)[:2]
        first = g[0][1]
        second = g[1][1] if len(g) > 1 else first
        w = g[1][0] / (g[0][0] + g[1][0]) if len(g) > 1 else 0
        wts += [names.index(first), names.index(second), round(w * 255)]
        p = v.co
        pts += [p.x * K, (p.z - zmin) * K, -p.y * K]
        zones.append(zone_of[first])
    tris = []
    for poly in me.polygons:
        vs = list(poly.vertices)
        for i in range(1, len(vs) - 1):
            tris += [vs[0], vs[i], vs[i + 1]]
    print('V02 level', len(levels), len(tris) // 3, 'triangles', len(me.vertices), 'vertices')
    levels.append(dict(
        points=encode(np.round(np.array(pts) * UNIT).astype('<i2')),
        faces=encode(np.array(tris).astype('<u2')),
        weights=encode(np.array(wts).astype('u1')),
        zones=encode(np.array(zones).astype('u1'))))
    bpy.data.objects.remove(ob)

out = dict(unit=UNIT, bones=names, zones=ZONES, levels=levels)
(root / 'src/base-v02.json').write_text(json.dumps(out, indent=1) + '\n')
