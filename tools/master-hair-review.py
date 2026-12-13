"""Re-open the Blender library, audit all styles and render selected angle sheets."""
import bpy
import bmesh
from pathlib import Path
import math
from mathutils import Vector
import sys

scene = bpy.context.scene
root = Path(__file__).resolve().parents[1]
rig = bpy.data.objects['REO_MasterExplorer']
control = bpy.data.objects['00  HAIR SELECTOR']
library = bpy.data.collections['01  MASTER HAIR   /   001 - 014']
assert len(library.children)==14
assert len(rig.data.bones)==52 and len(bpy.data.actions)==8
hair = [ob for ob in library.all_objects if ob.type == 'MESH']
old = bpy.data.objects['Hair_Explorer_Purple_01']


def choose(i):
    control['Style'] = i
    control.update_tag()
    bpy.context.view_layer.update()
    assert old.hide_render == old.hide_viewport == bool(i)
    for ob in hair:
        assert ob.hide_render == ob.hide_viewport == (not ob.name.startswith(f'H{i:03}')), ob.name


def audit():
    assert bpy.context.view_layer.objects.active == control
    assert control['Style'] == 12
    assert all(ob.visible_get() == ob.name.startswith('H012') for ob in hair)
    for i in range(15):
        choose(i)
    for ob in hair:
        assert ob.parent==rig and ob.modifiers[0].object==rig
        assert ob.modifiers[1].type == 'SUBSURF'
        mesh = ob.data
        assert mesh.uv_layers.get('StrandFlow') and mesh.color_attributes.get('Color')
        assert all(abs(sum(w.weight for w in v.groups)-1)<1e-5 for v in mesh.vertices)
        bm = bmesh.new()
        bm.from_mesh(mesh)
        assert all(e.is_manifold and e.is_contiguous for e in bm.edges),ob.name
        assert all(f.calc_area()>1e-13 for f in bm.faces),ob.name
        bm.free()
        assert not any(not d.driver.is_valid for d in ob.animation_data.drivers)
    # Check the evaluated meshes in action, including the long hair's chest weights.
    rig.hide_set(False)
    for i in range(1, 15):
        choose(i)
        visible = [o for o in hair if o.visible_get()]
        assert visible and all(o.name.startswith(f'H{i:03}') for o in visible)
        for action, frame in (('idle', 17), ('run', 6), ('sit', 12)):
            rig.animation_data.action = bpy.data.actions[action]
            scene.frame_set(frame)
            dg = bpy.context.evaluated_depsgraph_get()
            pivot = rig.evaluated_get(dg).pose.bones['head'].head
            for obj in visible:
                result = obj.evaluated_get(dg)
                assert len(result.data.vertices)>len(obj.data.vertices), obj.name
                for point in result.bound_box:
                    assert (Vector(point)-pivot).length<.69, (action,obj.name,point)
    print('PASS',len(hair),'meshes',sum(o['Islands'] for o in hair),'islands',
          sum(len(o.data.vertices) for o in hair),'control vertices',flush=True)


args = sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
if not args:
    audit()
else:
    folder, width, samples, ids, views = args
    path = root / 'checks' / folder
    path.mkdir(parents=True,exist_ok=True)
    scene.render.resolution_x = scene.render.resolution_y = int(width)
    scene.cycles.samples = int(samples)
    scene.cycles.max_bounces = 3
    scene.render.use_persistent_data = True
    scene.render.use_simplify = True
    scene.render.simplify_subdivision_render = 1 if int(width)<600 else 2
    bpy.data.collections['Backpack'].hide_render = True
    cam = scene.camera
    for i in map(int, ids.split(',')):
        choose(i)
        for view in views.split(','):
            angle = math.radians(float(view))
            cam.location = (-3*math.sin(angle), -3*math.cos(angle),1.592)
            cam.rotation_euler = (Vector((0,.022,1.369))-cam.location).to_track_quat('-Z','Y').to_euler()
            scene.render.filepath = str(path / f'{i:03}-{view}.png')
            bpy.ops.render.render(write_still=True)
