"""Create an editable master and inspect the outfits exported by --body."""
import bpy
import math
from pathlib import Path
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
name = 'REO_Master_Base_V01'
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.fps = 30


def load(path):
    before = set(scene.objects)
    bpy.ops.import_scene.gltf(filepath=str(path), merge_vertices=True, disable_bone_shape=True)
    objects = set(scene.objects) - before
    rig = next(o for o in objects if o.type == 'ARMATURE')
    assert len(rig.data.bones) == 52
    rig.animation_data.action = None
    for track in rig.animation_data.nla_tracks:
        track.mute = True
    for bone in rig.pose.bones:
        bone.matrix_basis.identity()
    for o in objects:
        if o.type == 'EMPTY':
            o.empty_display_size = .018
            o.hide_set(True)
    rig.show_in_front = True
    rig.data.display_type = 'STICK'
    return rig


rig = load(root/'models'/f'{name}_LOD0.glb')
assert len(bpy.data.actions) == 8
for action in bpy.data.actions:
    action.use_fake_user = True
scene.frame_start = 0
scene.frame_end = 74
scene.frame_set(0)
bpy.ops.object.select_all(action='DESELECT')
body = bpy.data.objects['Master_Base_Body']
body.select_set(True)
bpy.context.view_layer.objects.active = body
body.data.uv_layers.new(name='BodyUV')
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=math.radians(64), island_margin=.002, margin_method='FRACTION')
bpy.ops.object.mode_set(mode='OBJECT')
bpy.ops.object.select_all(action='DESELECT')
bpy.context.view_layer.objects.active = rig
rig.select_set(True)
bpy.context.preferences.filepaths.save_version = 0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'models'/f'{name}_Rigged.blend'), compress=True)

# All preview objects below live only in memory.
rig.location.x = -1.94
for i in range(4):
    figure = load(root/'checks'/f'Fashion_{i}_LOD0.glb')
    pivot = bpy.data.objects.new('Stand', None)
    scene.collection.objects.link(pivot)
    figure.parent = pivot
    pivot.location.x = (i-1)*.97
    pivot.rotation_euler.z = [0, .55, -.64, .05][i]
    action = bpy.data.actions[['idle','walk','run','idle'][i]]
    figure.animation_data.action = action
    figure.animation_data.action_slot = action.slots[0]
scene.frame_set(5)
scene.render.engine = 'CYCLES'
scene.cycles.samples = 5
scene.cycles.max_bounces = 2
scene.cycles.use_denoising = True
scene.render.resolution_x = 1800
scene.render.resolution_y = 720
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.world = bpy.data.worlds.new('Studio')
scene.world.node_tree.nodes.get('Background').inputs['Color'].default_value = (.66,.70,.91,1)
target = Vector((0,0,.81))
for position, energy in [((-2,-4,4),440),((3,1,3),300)]:
    bpy.ops.object.light_add(type='AREA', location=position)
    light = bpy.context.object
    light.data.energy = energy
    light.data.size = 4
    light.rotation_euler = (target-light.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.mesh.primitive_plane_add(size=100,location=(0,0,-.005))
bpy.ops.object.camera_add(location=(0,-7,1.27))
camera = bpy.context.object
camera.data.type = 'ORTHO'
camera.data.ortho_scale = 4.95
camera.rotation_euler = (target-camera.location).to_track_quat('-Z','Y').to_euler()
scene.camera = camera
scene.render.filepath = str(root/'docs'/'base-fashion.png')
bpy.ops.render.render(write_still=True)
