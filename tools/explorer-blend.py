"""Build the editable master from the same skinned modules as the browser."""
from pathlib import Path
import bpy
import bmesh
import math
from mathutils import Vector, Quaternion

root = Path(__file__).resolve().parents[1]
name = 'REO_MasterExplorer_Base_V01'
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = 30
bpy.ops.import_scene.gltf(filepath=str(root / 'models' / (name + '_LOD0.glb')),
                          merge_vertices=True, disable_bone_shape=True)
rig = bpy.data.objects['REO_MasterExplorer']
assert len(rig.data.bones) == 52 and len(bpy.data.actions) == 8
parts = [o for o in rig.children if o.type == 'MESH']
sockets = [o for o in rig.children if o.type == 'EMPTY']
assert len(parts) == 41 and len(sockets) == 19
rig.data.display_type = 'STICK'
rig.show_in_front = True
rig.animation_data.action = None
for bone in rig.pose.bones:
    bone.matrix_basis.identity()
for action in bpy.data.actions:
    action.use_fake_user = True
scene.frame_start = 0
scene.frame_end = 74
scene.frame_set(0)
bpy.context.view_layer.update()

def collection(title, objects):
    group = bpy.data.collections.new(title)
    scene.collection.children.link(group)
    for ob in objects:
        for old in list(ob.users_collection):
            old.objects.unlink(ob)
        group.objects.link(ob)
    return group

for ob in sockets:
    ob.empty_display_size = .025
collection('Equipment sockets', sockets).hide_viewport = True
collection('Backpack', [o for o in parts if o.name.startswith('Backpack')])
collection('Head', [o for o in parts if o.name.startswith(('Head_', 'Hair_', 'Ear_', 'Eye', 'Lid_', 'Mouth'))])
collection('Utility belt', [o for o in parts if o.name.startswith(('Utility', 'Belt_', 'Sample_', 'Hip_'))])
# The game uses vertex colours. Provide an additional atlas for painting custom skins.
bpy.ops.object.select_all(action='DESELECT')
for ob in parts:
    ob.select_set(True)
    ob.data.name = ob.name
    ob.data.uv_layers.new(name='ExplorerUV')
bpy.context.view_layer.objects.active = parts[0]
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
# Restore welded topology across the GLB's split normal seams before UV packing.
bpy.ops.mesh.remove_doubles(threshold=0.0000001, use_sharp_edge_from_normals=True)
bpy.ops.uv.smart_project(angle_limit=math.radians(64), island_margin=.0015, margin_method='FRACTION')
bpy.ops.object.mode_set(mode='OBJECT')
bpy.ops.object.select_all(action='DESELECT')

for ob in parts:
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    assert all(e.is_manifold and e.is_contiguous for e in bm.edges), ob.name
    bm.free()

# A hidden, neutral fitting body for authoring replacement clothes. Derive its
# axes from the imported rest bones, independent of Blender's bone roll.
verts, faces, weights = [], [], []
def form(bone, start, end, radii, target=None):
    axis = (end - start).normalized()
    across = axis.cross(Vector((0, 1, 0))).normalized()
    depth = axis.cross(across)
    base = len(verts)
    n = 16
    for j, (u, w, d) in enumerate(radii):
        centre = start.lerp(end, u)
        for i in range(n):
            a = math.tau * i / n
            verts.append(centre + w * math.cos(a)*across + d * math.sin(a)*depth)
            mix = max(0, min(1, (u - .75)*2)) if target else 0
            weights.append((bone, target, mix))
            if j:
                l = base + (j-1)*n + i
                r = base + (j-1)*n + (i+1)%n
                faces.append((l, r, r+n, l+n))
    faces.extend([tuple(reversed(range(base,base+n))), tuple(range(len(verts)-n,len(verts)))])
def joint(key):
    return rig.data.bones[key].head_local.copy()
form('hip',joint('hip'),joint('chest'),[(-1,.082,.043),(-.4,.129,.062),(.6,.122,.066),(1.4,.109,.062)],'chest')
form('chest',joint('chest'),joint('Neck'),[(-.12,.105,.061),(.27,.102,.059),(.68,.119,.071),(.83,.142,.062),(.96,.049,.042)])
for s in ('-1','1'):
    for b, end, radius in [('arm','elbow',.043),('elbow','hand',.038),('thigh','shin',.063),('shin','foot',.048)]:
        form(b+s,joint(b+s),joint(end+s),[(-.1,.62*radius,.63*radius),(.09,radius,radius),
              (.35,radius,radius),(.88,radius*.73,radius*.75),(1.08,radius*.55,radius*.59)],end+s)
    form('hand'+s,joint('hand'+s),joint('grip'+s),[(0,.021,.024),(.8,.024,.036),(1.3,.021,.034),(1.91,.014,.024)])
    form('foot'+s,joint('foot'+s),joint('foot'+s)+Vector((0,-.01,-.077)),
         [(-.55,.037,.051),(.55,.052,.063),(.94,.05,.059)])
geometry = bpy.data.meshes.new('Body_Fit')
geometry.from_pydata(verts, [], faces)
geometry.update()
body = bpy.data.objects.new('Body_Fit', geometry)
body.parent = rig
body.modifiers.new('Armature', 'ARMATURE').object = rig
for i, (b, other, weight) in enumerate(weights):
    for key, value in [(b,1-weight),(other,weight)]:
        if value:
            group = body.vertex_groups.get(key) or body.vertex_groups.new(name=key)
            group.add([i], value, 'REPLACE')
body.hide_render = True
collection('Fitting body', [body]).hide_viewport = True
rig.hide_set(True)
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type == 'VIEW_3D':
            space = area.spaces.active
            space.region_3d.view_location = (0,0,.8)
            space.region_3d.view_rotation = Quaternion((1,0,0),math.pi/2)
            space.region_3d.view_distance = 2.6
            space.region_3d.view_perspective = 'ORTHO'
            space.shading.color_type = 'VERTEX'
            space.overlay.show_floor = False
            space.overlay.show_axis_x = space.overlay.show_axis_y = False
scene.view_settings.view_transform = 'Standard'
bpy.context.preferences.filepaths.save_version = 0
bpy.context.preferences.filepaths.file_preview_type = 'NONE'
bpy.ops.wm.save_as_mainfile(filepath=str(root / 'models' / (name+'.blend')), compress=True)
