"""Render the dressed Blender master. Run in background with the blend open."""
import bpy
import math
from pathlib import Path
from mathutils import Vector

scene = bpy.context.scene
rig = bpy.data.objects['REO_MasterExplorer']
assert len(rig.data.bones) == 52 and len(bpy.data.actions) == 8
assert sum(len(o.data.uv_layers) for o in rig.children if o.type=='MESH') == 41
rig.hide_set(False)
rig.animation_data.action = bpy.data.actions['idle']
scene.frame_set(1)
scene.render.engine = 'CYCLES'
scene.cycles.samples = 16
scene.cycles.max_bounces = 4
scene.cycles.use_denoising = True
scene.render.resolution_x = 640
scene.render.resolution_y = 1080
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.world = bpy.data.worlds.new('Preview')
scene.world.node_tree.nodes.get('Background').inputs['Color'].default_value = (.46,.46,.52,1)

def aim(ob, target=(0,0,.85)):
    ob.rotation_euler = (Vector(target) - ob.location).to_track_quat('-Z','Y').to_euler()

for p,power,size,color in [((-1.7,-2.75,3.75),125,2.5,(1,.95,.91)),
                           ((2.6,-1.4,1.85),48,2.4,(.92,.94,1)),
                           ((1.4,1.6,2.9),122,1.8,(.96,.93,1))]:
    bpy.ops.object.light_add(type='AREA', location=p)
    light = bpy.context.object
    light.data.energy = power
    light.data.shape = 'DISK'
    light.data.size = size
    light.data.color = color
    aim(light)

# Only the preview sees the seamless studio floor. Do not save this scene.
bpy.ops.mesh.primitive_plane_add(size=200, location=(0,0,-.001))
floor = bpy.context.object
mat = bpy.data.materials.new('Floor')
bsdf = mat.node_tree.nodes.get('Principled BSDF')
bsdf.inputs['Base Color'].default_value = (.38,.37,.46,1)
bsdf.inputs['Roughness'].default_value = .91
bsdf.inputs['Emission Color'].default_value = (.42,.41,.51,1)
bsdf.inputs['Emission Strength'].default_value = 1
floor.data.materials.append(mat)
bpy.ops.object.camera_add()
cam = bpy.context.object
cam.data.type = 'ORTHO'
cam.data.ortho_scale = 1.773
scene.camera = cam
for label, yaw in [('explorer',.565),('front',0),('profile',math.pi/2),('rear',math.pi)]:
    cam.location = (-5*math.sin(yaw),-5*math.cos(yaw),1.32 if label=='explorer' else .97)
    aim(cam,(0,0,.805))
    output = 'docs' if label=='explorer' else 'checks'
    scene.render.filepath = str(Path(__file__).resolve().parents[1] / output / (label+'.png'))
    bpy.ops.render.render(write_still=True)
