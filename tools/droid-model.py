"""Run in Blender with MASTER_AI-DROID.blend open. Never save the source scene."""
from pathlib import Path
import bpy
from mathutils import Vector

root = Path(__file__).resolve().parents[1]
assert Path(bpy.data.filepath).name == 'MASTER_AI-DROID.blend'
scene = bpy.context.scene
source = bpy.data.objects['output_unwrapped']
bpy.context.view_layer.objects.active = source
source.select_set(True)
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.separate(type='LOOSE')
bpy.ops.object.mode_set(mode='OBJECT')

# Largest to smallest disconnected surface in the source. Keep the loop
# pivots level with the crystal so the components can turn independently.
parts = sorted(scene.objects, key=lambda ob: len(ob.data.vertices), reverse=True)
names = ['Frame', 'Orbit', 'Prism', 'Halo', 'Emitter']
assert [len(o.data.vertices) for o in parts] == [14560,5841,5136,3241,820]
material = source.active_material
bsdf = material.node_tree.nodes.get('Principled BSDF')
for slot in ['Metallic', 'Roughness', 'Normal']:
    material.node_tree.links.remove(bsdf.inputs[slot].links[0])
bsdf.inputs['Metallic'].default_value = .09
bsdf.inputs['Roughness'].default_value = .45
albedo = bsdf.inputs['Base Color'].links[0].from_node.image
for ob, name in zip(parts, names):
    ob.name = ob.data.name = name
    center = sum((Vector(v) for v in ob.bound_box), Vector()) / 8
    if name in ('Frame','Orbit','Prism'):
        center = Vector((0,.142,-.012))
    for v in ob.data.vertices:
        v.co = (v.co - center) * .62
    ob.location = ob.rotation_euler.to_matrix() @ (center * .62)
    ob.modifiers.new('Field mesh', 'DECIMATE').use_collapse_triangulate = True
    ob.data.update()

crystal = material.copy()
crystal.name = 'Crystal'
node = crystal.node_tree.nodes.get('Principled BSDF')
node.inputs['Base Color'].default_value = (.38,.55,1,1)
node.inputs['Emission Color'].default_value = (.08,.34,.95,1)
node.inputs['Emission Strength'].default_value = .34
parts[2].data.materials[0] = crystal

for lod, size, counts in [(0,512,[2950,1100,740,590,400]), (1,256,[1180,486,316,280,186])]:
    albedo.scale(size,size)
    for ob, target in zip(parts, counts):
        ob.modifiers[0].ratio = target / len(ob.data.loop_triangles)
    bpy.context.view_layer.update()
    bpy.ops.export_scene.gltf(filepath=str(root/'models'/f'AI-Droid-Prism-LOD{lod}.glb'),
                              export_format='GLB', export_apply=True, export_animations=False,
                              export_image_format='JPEG', export_jpeg_quality=92)
