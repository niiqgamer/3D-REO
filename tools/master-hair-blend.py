"""Author the editable REO hair library in Blender. Run in background with --factory-startup."""
import math
from math import sin, cos, pi, tau
from pathlib import Path

import bpy
from mathutils import Vector, Quaternion

ROOT = Path(__file__).resolve().parents[1]
bpy.ops.wm.open_mainfile(filepath=str(ROOT / 'models/REO_MasterExplorer_Base_V01.blend'))
scene = bpy.context.scene
rig = bpy.data.objects['REO_MasterExplorer']
origin = rig.data.bones['head'].head_local
unit = rig.data.bones['Gaze_L'].head_local.x / .158
titles = ('Buzz', 'Wave fade', 'Swoop', 'Curtains', 'Ripple', 'Short locs', 'Bangs bob',
          'Silk bob', 'Feather', 'Cascade', 'High pony', 'Siren', 'Cloud', 'Gold locs')
sides = (-1, 1)
front = (0, 0, 1)
up = (0, 1, 0)


def world(p):
    # Head design space is Y-up, +Z toward the face.
    return origin + unit * Vector((p[0], -p[2], p[1]))


def smooth(a, b, x):
    t = max(0, min(1, (x - a) / (b - a)))
    return t*t*(3 - 2*t)


def rgb(code):
    return Vector(tuple(((int(code[k:k+2], 16)/255 + .055)/1.055)**2.4 for k in (0, 2, 4)))


def collection(parent, name):
    col = bpy.data.collections.new(name)
    parent.children.link(col)
    return col


library = collection(scene.collection, '01  MASTER HAIR   /   001 - 014')
control = bpy.data.objects.new('00  HAIR SELECTOR', None)
library.objects.link(control)
control.empty_display_size = .025
control.empty_display_type = 'PLAIN_AXES'
control['Style'] = 12
control.id_properties_ui('Style').update(min=0, max=14, default=12,
    description='0 Drift   /   ' + '   /   '.join(f'{i:02} {s}' for i, s in enumerate(titles, 1)))


def switch(ob, number):
    for key in ('hide_viewport', 'hide_render'):
        d = ob.driver_add(key).driver
        var = d.variables.new()
        var.name = 'style'
        var.targets[0].id = control
        var.targets[0].data_path = '["Style"]'
        d.expression = f'style != {number}'


switch(bpy.data.objects['Hair_Explorer_Purple_01'], 0)


def material(name, mode):
    mat = bpy.data.materials.new(name)
    tree = mat.node_tree
    shader = tree.nodes.get('Principled BSDF')
    shader.location = (490, 120)
    tree.nodes.get('Material Output').location = (820, 120)
    connect = tree.links.new

    def node(kind, x, y, label):
        n = tree.nodes.new('ShaderNode' + kind)
        n.location = (x, y)
        n.label = label
        return n

    dye = node('VertexColor', -370, 285, 'Root to tip')
    dye.layer_name = 'Color'
    shader.inputs['Roughness'].default_value = (.54, .73, .31)[mode]
    shader.inputs['Specular IOR Level'].default_value = (.28, .19, .48)[mode]
    if mode == 2:
        shader.inputs['Metallic'].default_value = .54
        connect(dye.outputs[0], shader.inputs['Base Color'])
        return mat
    shader.inputs['Sheen Weight'].default_value = .061
    shader.inputs['Sheen Roughness'].default_value = .63
    source = node('TexCoord', -1080, -65, 'Along each lock')
    mapping = node('VectorMath', -850, -65, 'Nap' if mode else 'Directional grain')
    mapping.operation = 'MULTIPLY'
    mapping.inputs[1].default_value = (1, 1, 1) if mode else (53, 3.7, 1)
    connect(source.outputs['Object' if mode else 'UV'], mapping.inputs[0])
    noise = node('TexNoise', -600, -65, 'Fine variation')
    noise.inputs['Scale'].default_value = 415 if mode else 1.19
    noise.inputs['Detail'].default_value = 2.35
    noise.inputs['Roughness'].default_value = .58
    connect(mapping.outputs[0], noise.inputs['Vector'])
    contrast = node('MapRange', -355, -40, 'Fibre contrast')
    contrast.inputs['To Min'].default_value = .33 if mode else .53
    contrast.inputs['To Max'].default_value = 1.67 if mode else 1.47
    connect(noise.outputs['Fac'], contrast.inputs[0])
    mul = node('MixRGB', -30, 225, 'Tint')
    mul.blend_type = 'MULTIPLY'
    mul.inputs[0].default_value = 1
    connect(dye.outputs[0], mul.inputs[1])
    connect(contrast.outputs[0], mul.inputs[2])
    connect(mul.outputs[0], shader.inputs['Base Color'])
    bump = node('Bump', 170, -155, 'Micro-relief')
    bump.inputs['Strength'].default_value = .315 if mode else .235
    bump.inputs['Distance'].default_value = .00074 if mode else .00043
    connect(noise.outputs['Fac'], bump.inputs['Height'])
    connect(bump.outputs[0], shader.inputs['Normal'])
    return mat


silk, velvet, trim = (material('REO  /  ' + name, i) for i, name in enumerate(
    ('Iris silk', 'Violet velvet', 'Brushed gold')))
root, dark, plum, iris, orchid, gloss = map(rgb, ('482854','593365','714183','85519c','a366c2','bf80d9'))
gold, honey, pearl = map(rgb, ('ffb546', 'd5762e', 'ffebc6'))


class Layer:
    """One mesh per editable region. Each lock is a closed, separately selectable island."""
    def __init__(self, label, mat):
        self.label = label
        self.mat = mat
        self.verts, self.faces, self.colors, self.uv, self.weights = [], [], [], [], []
        self.count = 0

    def tube(self, rings, drape=False):
        start = len(self.verts)
        n, k = len(rings[0]), len(rings)
        self.count += 1
        for j, row in enumerate(rings):
            for i, (p, c) in enumerate(row):
                self.verts.append(world(p))
                self.weights.append(.82 * smooth(.46, 1.08, -p[1]) if drape else 0.)
                self.colors.extend((*c, 1.))
                if j:
                    a = start + (j-1)*n + i
                    b = start + (j-1)*n + (i+1)%n
                    self.faces.append((a, b, b+n, a+n))
                    u, v, du, dv = i/n, (j-1)/(k-1), (i+1)/n, j/(k-1)
                    self.uv.extend((u,v, du,v, du,dv, u,dv))
        for end in (0, 1):
            order = list(range(n)) if end else list(reversed(range(n)))
            self.faces.append(tuple(start + end*(k-1)*n + i for i in order))
            for i in order:
                self.uv.extend((.5+.48*cos(tau*i/n), .5+.48*sin(tau*i/n)))

    def build(self, group, number):
        name = f'H{number:03}  /  {self.label}'
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(self.verts, [], self.faces, shade_flat=False)
        mesh.update()
        obj = bpy.data.objects.new(name, mesh)
        group.objects.link(obj)
        obj['Islands'] = self.count
        mesh.materials.append(self.mat)
        uv = mesh.uv_layers.new(name='StrandFlow')
        uv.data.foreach_set('uv', self.uv)
        col = mesh.color_attributes.new(name='Color', type='FLOAT_COLOR', domain='POINT')
        col.data.foreach_set('color', self.colors)
        obj.parent = rig
        head = obj.vertex_groups.new(name='head')
        head.add(range(len(self.verts)), 1., 'REPLACE')
        if max(self.weights):
            chest = obj.vertex_groups.new(name='chest')
            for i, w in enumerate(self.weights):
                if w:
                    head.add([i], 1-w, 'REPLACE')
                    chest.add([i], w, 'REPLACE')
        obj.modifiers.new('Explorer binding', 'ARMATURE').object = rig
        sub = obj.modifiers.new('Surface polish', 'SUBSURF')
        sub.levels, sub.render_levels = 1, 2
        sub.uv_smooth = 'PRESERVE_BOUNDARIES'
        switch(obj, number)


def layer(name, mat=silk):
    if name not in layers:
        layers[name] = Layer(name, mat)
    return layers[name]


def sample(path, u):
    """Cubic guide with tangent extrapolation at the ends."""
    pos = min(1, max(0, u))*(len(path)-1)
    i = min(len(path)-2, int(pos))
    t = pos-i
    b, c = path[i], path[i+1]
    a = path[i-1] if i else b*2-c
    d = path[i+2] if i+2 < len(path) else c*2-b
    return b + .5*t*(c-a + t*(2*a-5*b+4*c-d + t*(3*(b-c)+d-a)))


def strand(label, dye, rows, axis=front, depth=.78, side=1, twist=0., drape=False, cord=False):
    """Sculpt a ribbon with a curved cross section and asymmetric ridges in a transported frame."""
    section = layer(label, velvet if cord else silk)
    path = [Vector((side*x, y, z)) for x,y,z,r in rows]
    widths = [r for x,y,z,r in rows]
    guide = Vector((side*axis[0], *axis[1:])).normalized()
    steps = 2*(len(rows)-1)
    n = 14 if cord else 24
    phase = section.count*2.39996
    rings = []
    for j in range(steps+1):
        u = j/steps
        center = sample(path, u)
        direction = (sample(path, u+.002)-sample(path, u-.002)).normalized()
        if abs(guide.dot(direction)) > .995:
            guide = direction.orthogonal().normalized()
        across = guide.cross(direction).normalized()
        guide = direction.cross(across).normalized()
        tilt = side*twist*(u-.25)
        width = max(.005, sample(widths, u))
        row = []
        for i in range(n):
            a = tau*i/n
            wave = a + .11*sin(4*u+phase)
            relief = (.051*cos(4*wave+.3) + .043*sin(7*wave) + .034*cos(3*wave+phase))
            if cord:
                relief = .024*sin(3*wave + 13*u + phase) + .015*cos(5*a-23*u)
            r = width*(1+relief)
            x = cos(a)*r
            y = sin(a)*r*depth
            if not cord:
                y += .145*width*(1-2*cos(a)**2)*sin(pi*u)
            p = center + (x*cos(tilt)-y*sin(tilt))*across + (x*sin(tilt)+y*cos(tilt))*guide
            luster = (.61+.39*sin(pi*u)**.68) * (.826+.172*sin(a)+relief*1.26)
            shade = dye.lerp(orchid, .048*sin(pi*u)**2) * luster
            row.append((p, shade))
        rings.append(row)
    section.tube(rings, drape)
    return path


def cap(cropped=False, fade=False):
    # Cut the temple high over the ear, taper the nape and tuck the edge under the head.
    n = 96 if cropped else 48
    tint = rgb('e5ac92')
    rings = []
    for j in range(-2, 20):
        row = []
        for i in range(n):
            a = (i/n-.5)*tau
            b = abs(a)
            edge = .363-.026*smooth(.35, .76, b)-.365*smooth(.745, 1.25, b)
            edge += .036*smooth(1.24, 1.47, b)-.462*smooth(1.61, 2.54, b)
            if not cropped:
                edge += (.035 + .017*cos(6*a+.2) - .037*math.exp(-((a-.07)/.137)**2))*(1-smooth(.55, 1.25, b))
            t = max(j, 0)/19
            lat = math.asin((edge-.046)/.567)
            angle = lat+(pi/2-.018-lat)*t
            r = cos(angle)
            factor = (.78 if j == -2 else .952 if j == -1 else 1.)
            h = .046+.567*sin(angle)
            p = Vector((.538*r*sin(a)*factor, h if j!=-2 else .03, .55*r*cos(a)*factor-.029))
            if not cropped:
                p.z -= .032*(1-smooth(.05,.53,h))
                p.y += .017*t
            if fade:
                value = smooth(edge-.021, .283+.151*cos(a), h)
                color = tint.lerp(root, value).lerp(plum, .35*t)
            elif cropped:
                color = rgb('815b81')*(.86+.14*t)
            else:
                color = root.lerp(dark,t)
            row.append((p, color))
        rings.append(row)
    layer('Hairline', velvet if cropped else silk).tube(rings)


def fade_top():
    for row in range(2):
        for j in range(-5, 6):
            a = j*.387+.034*cos(j*1.73+row)
            x,z = sin(a),-cos(a)
            h = .297+.081*row+.033*abs(x)+.037*sin(4*j+row)
            d = 1 if j < 2 else -1
            def at(delta, r, y, w):
                return (r*sin(a+delta*d), h+y, -r*cos(a+delta*d)-.032, w)
            strand('Fade / broken edge', (plum,dark,plum)[j%3], [
                at(-.31,.294,.155,.043),at(-.217,.421,.112,.087),
                at(.042,.49,.035,.078),at(.24,.525,.018,.05),at(.378,.531,.074,.008)
            ], (x,0,z), .77)
    for j in range(5):
        z = .405-j*.164
        h = .446+.1*sin(j*.79)+.018*sin(4.35*j)
        strand('Quiff', (iris,plum,iris,plum,plum)[j], [
            (.353,h-.101,z-.079,.036),(.299,h+.058,z-.041,.098),
            (.144-.029*j,h+.109,z+.019,.123),(-.056-.057*j,h+.056,z+.053,.117),
            (-.238-.027*j,h,z+.049,.101),(-.394,h+.043,z-.024,.059),
            (-.44+.043*sin(j*2.2),h+.123,z-.124,.009)], front,.87,twist=.33)
    strand('Crest', iris, [(.408,.293,.167,.042),(.403,.468,.222,.091),
           (.296,.597,.236,.109),(.132,.681,.197,.076),(.041,.733,.071,.009)],front,.91)
    strand('Crest', orchid, [(.256,.514,.42,.016),(.119,.523,.532,.044),
           (-.088,.434,.558,.049),(-.262,.405,.477,.036),(-.387,.494,.367,.006)],front,.67)


def nape():
    for j in range(-6,7):
        a = j*.239
        x,z = sin(a),-cos(a)
        h = -.456+.398*(abs(j)/6)**2+.019*cos(j*4)
        strand('Nape', dark if j%3 else plum, [
            (.355*x,.32,z*.411-.073,.074),(.503*x,.12,z*.53-.111,.133),
            (.481*x,-.083+.21*x*x,z*.524-.133,.128),
            (.363*x,h+.129,z*.437-.12,.093),(.298*x,h,z*.336-.096,.012)
        ], (x,0,z),.81,twist=.26*x)


def temples(long=False):
    for s in sides:
        end = [(.46,-.157,.205,.047),(.47,-.326,.263,.039),(.384,-.439,.339,.008)] if long else [(.463,-.104,.222,.01)]
        strand('Temples', plum,[(.309,.394,.263,.049),(.451,.272,.26,.121),
                (.492,.103,.211,.096),(.498,-.005,.189,.069),*end], (1,0,.44),.78,s)


def feather_back(offset):
    # Locks cross the crown and sweep inward towards a low central point.
    nape()
    strand('Whorl', plum,[(offset,.532,.088,.052),(.097,.607,-.204,.111),
        (.043,.467,-.575,.165),(-.041,.247,-.71,.15),(-.024,.037,-.771,.106),
        (.049,-.159,-.71,.01)],(0,0,-1),.82,twist=.37)
    for s in sides:
        for j in range(5):
            a = .138+.289*j
            x,z = sin(a),-cos(a)
            q = .034*sin(3*j+s)
            strand('Crown', iris if (j+s)%4==0 else plum,[
                (s*offset,.561,.132-.023*j,.054),(.15*x+.036,.604,-.117+z*.126,.118),
                (.393*x+.081,.478,z*.4-.138,.159),
                (.472*x+.086,.246+.019*j,z*.491-.168,.155),
                (.36*x+.039,.036+.044*j,z*.548-.167,.109),
                (.209*x-.036,-.204+.081*j+q,z*.511-.144,.009)
            ],(x,0,z),.74,s,twist=.47)
            if j<4:
                strand('Nape feathers', plum if j%2 else dark, [
                    (.42*x+.072,.274,z*.383-.153,.047),(.496*x+.135,.123,z*.481-.21,.108),
                    (.454*x+.068,-.035+.05*j,z*.526-.164,.117),
                    (.338*x,-.185+.059*j,z*.488-.145,.084),
                    (.15*x,-.362+.064*j,z*.422-.121,.008)
                ],(x,0,z),.74,s,twist=-.53)
        strand('Side sweep',plum,[(.094,.496,.303,.033),(.272,.531,.242,.118),
               (.416,.479,.123,.131),(.505,.409,-.062,.106),(.544,.331,-.282,.074),
               (.462,.263,-.443,.011)], (1,0,.2),.87,s)
        for j in range(2):
            h = .125*j
            strand('Side sweep', plum if not j else iris, [
                (.168,.499,.264,.047),(.352,.433+h*.4,.32,.116),
                (.484,.319+h*.61,.264,.129),(.547,.24+h,.103,.113),
                (.583,.159+h,-.107,.106),(.576,.051+h,-.252,.074),
                (.482,-.063+h,-.352,.009)
            ],(1,0,.23),.69,s,twist=.36)


def swoop():
    strand('Fringe', plum,[(.154,.483,.184,.054),(.067,.624,.236,.116),
        (-.158,.621,.328,.145),(-.345,.469,.336,.151),(-.527,.353,.256,.091),
        (-.637,.383,.113,.012)],front,.87,twist=.45)
    strand('Fringe', iris,[(.071,.51,.097,.04),(.122,.619,.293,.098),
        (.033,.594,.441,.124),(-.103,.455,.504,.144),(-.264,.325,.474,.126),
        (-.456,.278,.37,.083),(-.589,.328,.198,.009)],front,.89,twist=-.51)
    strand('Ribbon',orchid,[(.116,.521,.368,.018),(.032,.568,.51,.05),
        (-.059,.466,.594,.081),(-.187,.324,.595,.098),(-.363,.265,.538,.071),
        (-.511,.301,.427,.044),(-.583,.371,.306,.008)],front,.69,twist=.24)
    strand('Fringe',plum,[(.112,.521,.178,.058),(.249,.526,.354,.109),
        (.383,.434,.391,.112),(.488,.266,.327,.094),(.566,.142,.178,.062),
        (.576,.093,.033,.009)],front,.84,twist=-.34)
    strand('Fringe',iris,[(.155,.473,.293,.023),(.243,.508,.433,.055),
        (.383,.417,.477,.061),(.507,.249,.381,.041),(.575,.182,.204,.008)],front,.77)


def part(offset=0., flick=True):
    for s in sides:
        x = offset*s
        drop = .038*s if offset else .012*s
        strand('Parting', iris if s<0 else plum,[
            (x,.535,.06,.051),(x+.083,.621,.24,.111),(x+.162,.538,.394,.147),
            (.282+.49*x,.384+drop,.434,.157),(.435,.263+drop,.369,.126),
            (.543,.203,.239,.084),(.61,.149,.033,.015)
        ], front,.87,s,twist=.55)
        if flick:
            strand('Parting / turn', orchid if s<0 else iris, [
                (x+.011,.574,.205,.018),(x+.081,.635,.338,.055),
                (x+.175,.517,.489,.084),(.288+.5*x,.347+drop,.535,.104),
                (.448,.231+drop,.462,.087),(.588,.237+drop,.33,.051),
                (.656,.331+drop,.215,.008)
            ],front,.72,s,twist=.29)
            strand('Parting / turn', iris,[
                (.22,.369,.428,.026),(.39,.229+drop,.42,.071),
                (.529,.161+drop,.319,.059),(.608,.17,.209,.032),
                (.663,.229,.094,.007)
            ],front,.74,s)
        else:
            strand('Contour', orchid if s<0 else iris, [
                (x,.553,.213,.024),(x+.085,.598,.411,.078),
                (x+.189,.458,.548,.089),(.367,.296,.531,.097),
                (.526,.182,.387,.095),(.604,.083,.215,.092),
                (.633,.008,.062,.093),(.671,-.173,-.046,.092),
                (.632,-.341,-.022,.073),(.531,-.434,.041,.051),(.415,-.446,.137,.012)
            ],front,.84,s,twist=-.91)


def curls(puff):
    nape()
    # Overlapping, offset comma curls. Change their handedness between tiers.
    for tier,(count,arc,r,h) in enumerate(((9,1.41,.492,-.219),(11,1.772,.58,.048),
                                           (12,2.157,.532,.269),(9,2.219,.347,.441))):
        for j in range(count):
            phase = 4.13*j+5.82*tier
            a = arc*(2*j/(count-1)-1) + .052*sin(phase)
            if tier==2 and j in (0,count-1):
                a *= .895
            d = 1 if sin(phase*.71)>0 else -1
            if tier>=2 and abs(a)>1.82:
                d = -1 if a>0 else 1
            y = h+.057*sin(phase)+.05*abs(a)+.066*smooth(1.,1.65,abs(a))
            rad = r*(1.186 if puff else 1)+.026*cos(phase)
            size = (.18 if puff else .117) * (.78 if not tier else 1) * (1+.085*sin(phase))
            def comma(offset, dy, out, w):
                az = a+d*offset*(1.16 if tier==3 else 1)
                return (out*rad*sin(az), y+dy*size, -out*rad*cos(az)-.096, w*size)
            strand(('Low curls','Middle curls','High curls','Crown')[tier],
                (plum,iris,plum,dark,plum)[(j+tier)%5], [
                    comma(-.4,.72,.655,.42),comma(-.286,1,.917,.85),
                    comma(-.128,.24,1.042,1.05),comma(.072,-.477,1.098,.952),
                    comma(.255,-.474,1.122,.763),comma(.394,-.063,1.159,.447),
                    comma(.459,.495,1.166,.233),comma(.438,1.018,1.105,.071 if puff else .041)
                ], (sin(a),0,-cos(a)),.93,twist=.58*d)
    for j in range(4):
        z = .256-.19*j
        h = (.64 if puff else .602)+.024*sin(3*j)
        strand('Crown',iris if j%2 else plum, [
            (.291,h-.18,z,.041),(.198,h-.008,z+.047,.136),
            (.018,h+.025,z,.158),(-.137,h-.008,z-.027,.136),
            (-.281,h+.006,z-.014,.081),(-.322,h+.116,z,.014)
        ],front,.97,1 if j%2 else -1)
    for s in sides:
        strand('Temple curls',iris,[
            (.12,.506,.285,.08),(.245,.522,.358,.133),(.419,.395,.409,.129),
            (.536,.27,.356,.097),(.659,.262,.239,.061),(.703,.381,.146,.009)
        ],front,.96,s)
    strand('Fringe', iris,[(.288,.392,.208,.081),(.227,.572,.356,.134),
        (.093,.601,.444,.153),(-.094,.438,.49,.144),(-.301,.383,.443,.123),
        (-.478,.424,.322,.078),(-.515,.558,.23,.011)], front,.96)
    strand('Fringe', orchid if not puff else iris,[(.141,.522,.45,.04),(.002,.557,.573,.083),
        (-.105,.398,.629,.114),(-.258,.309,.638,.116),(-.399,.341,.603,.084),
        (-.488,.464,.526,.012)],front,.81)
    strand('Fringe', iris,[(.141,.548,.427,.054),(.038,.638,.49,.086),
        (-.147,.568,.541,.113),(-.271,.494,.505,.084),(-.385,.509,.461,.057),
        (-.452,.589,.362,.009)],front,.76)


def cuff(path, u, radius, half, name, color):
    # Milled edge and two narrow bevels. The cuff follows its own lock's normal.
    center = sample(path,u)
    axis = (sample(path,u+.002)-sample(path,u-.002)).normalized()
    across = axis.orthogonal().normalized()
    guide = axis.cross(across)
    rings = []
    for y,r,tint in [(-1,.76,honey),(-1,.931,color),(-.929,1.,color),
                     (-.822,1.,color),(-.757,.977,honey),(-.69,1,color),
                     (.69,1,color),(.757,.977,honey),(.822,1,color),
                     (.929,1,color),(1,.931,color),(1,.76,honey)]:
        row = []
        for i in range(32):
            angle = tau*i/32
            p = center+axis*(half*y)+(across*cos(angle)+guide*sin(angle))*(radius*r)
            row.append((p,tint))
        rings.append(row)
    layer(name,trim).tube(rings, True)


def locs(long):
    def cord(label, dye, points, radius=.064, accent=0):
        pts = list(map(Vector,points))
        tangent = (pts[-1]-pts[-2]).normalized()
        # Subdivide the approach before the round cap to avoid cubic overshoot.
        centers = pts[:-1] + [pts[-1]-tangent*radius*.7, pts[-1]]
        centers += [pts[-1]+tangent*(radius*v) for v in (.524,.88,1.)]
        profile = [.56]+[1+.044*sin(4.1*j) for j in range(len(pts)-1)]+[.978,.846,.51,.165]
        path = strand(label,dye,[(*p,radius*w) for p,w in zip(centers,profile)],
                      depth=.99,cord=True,drape=long)
        if accent:
            cuff(path,abs(accent)*(len(pts)-1)/(len(path)-1),radius*1.178,.046,
                 'Cuffs', gold if accent>0 else pearl)

    for j in range(-7,8):
        a = .224*j
        x,z = sin(a),-cos(a)
        end = -.386+.19*x*x+.019*sin(4*j)
        pts = [(.19*x,.47,.271*z),(.405*x,.327,.42*z-.067),
               (.506*x,.088,.512*z-.073),(.502*x,-.143,.514*z-.116)]
        if long:
            pts.extend([(.549*x,-.433,.5*z-.184),(.624*x,-.679,.514*z-.236),
                        (.687*x,-.979+.039*sin(j*3.72),.529*z-.268)])
        else:
            pts.append((.425*x,end,.448*z-.12))
        cord('Underlocks',dark if j%3 else plum,pts,.068,.842 if long and j%5==1 else 0)
    for j in range(-6,7):
        a = j*.266+.033*sin(j*3.86)
        x,z = sin(a),-cos(a)
        h = .053*cos(7.33*j)
        pts = [(.036*x,.573,.166),(.183*x-.054,.641+h*.67,.232*z+.067),
               (.412*x-.026,.509+h,.445*z-.031),(.541*x+.043*cos(j*3.66),.289,.564*z-.095),
               (.59*x+.036*sin(j),.039+h,.589*z-.112)]
        if long:
            pts.extend([(.593*x+.018*sin(j),-.22,.562*z-.192),(.637*x+.031*sin(j),-.539,.622*z-.209),
                        (.711*x+.023*cos(j),-.978+.053*sin(j*2.58)+.032*j/6,.605*z-.288)])
        else:
            pts.extend([(.596*x,-.065+h+.122*x*x,.598*z-.129),
                        (.546*x,-.2+h+.121*x*x,.553*z-.129)])
        band = {0:.682,-4:.841,-2:-.789,4:.733,6:.87}.get(j,0) if long else 0
        cord('Falling locks',iris if j%4==2 else plum,pts,.066,band)
    for s in sides:
        if long:
            for j in range(4):
                pts = [(.047,.542,.213),(.226,.611-.037*j,.221-.085*j),
                       (.441,.438-.043*j,.254-.061*j),(.559,.242-.019*j,.182-.072*j),
                       (.579,.119-.019*j,-.056-.092*j),(.539,-.069,-.191-.072*j),
                       (.582,-.384,-.199-.09*j),(.64,-.67,-.193-.077*j),
                       (.731,-.994+.029*j,-.091-.095*j)]
                cord('Swept locks',iris if j==1 else plum, [(s*x,y,z) for x,y,z in pts],.064,
                     .254 if j==0 and s<0 else .863 if j==0 else 0)
            cord('Face frame',iris if s<0 else plum,[(.019*s,.521,.236),(.158*s,.596,.319),
                 (.319*s,.462,.39),(.446*s,.23,.325),(.471*s,-.034,.237),
                 (.447*s,-.315,.256),(.404*s,-.599,.402),(.435*s,-.966,.542)],
                 .064,-.819 if s<0 else .756)
        else:
            for j in range(5):
                x = .182+j*.096
                z = .534-.061*j-.016*j*j
                h = (.285 if s<0 else .246)-.066*j+.028*sin(j*3.69+s)
                cord('Brow locks', orchid if j==0 and s<0 else iris if j==2 else plum,
                     [(.033*s,.545,.108),((x*.322)*s,.635,.223-.045*j),
                      (.731*x*s,.588-.017*j,.394-.087*j),((x-.028)*s,.422-.057*j,z-.011),
                      ((x+.034*sin(j*3.7+s))*s,h+.052,z+.012*cos(j*4.7))],.059)


def ponytail():
    temples(True)
    nape()
    # Draw the sides back into the elastic instead of using the short cut under the pony.
    for s in sides:
        for j in range(6):
            t = j/5
            strand('Gather', iris if j==1 else plum,[
                (.248,.417-.319*t,.27-.514*t,.045),
                (.421-.058*t,.38-.656*t,.246-.581*t,.103),
                (.511-.23*t,.308-.535*t,.059-.603*t,.123),
                (.504-.285*t,.317-.244*t,-.227-.397*t,.139),
                (.346-.163*t,.497-.158*t,-.397-.172*t,.116),
                (.131-.123*t,.606,-.407-.057*t,.056)
            ],(1,0,-t),.87,s,twist=.41)
        strand('Gather',plum,[(.05,.492,.341,.052),(.148,.598,.127,.132),
               (.182,.572,-.172,.152),(.061,.552,-.49,.071)], up,.85,s)
        strand('Gather',iris,[(.178,.496,.266,.053),(.344,.435,.26,.123),
               (.462,.387,.113,.126),(.455,.431,-.132,.097),(.273,.561,-.364,.084),
               (.108,.615,-.435,.048)],(1,0,.2),.79,s)
        strand('Gather',plum,[(.427,.214,.207,.047),(.546,.129,.043,.085),
               (.571,.101,-.139,.091),(.559,.209,-.299,.109),(.389,.388,-.462,.106),
               (.128,.58,-.46,.049)],(1,0,-.12),.78,s)
        strand('Gather',plum,[(.026,.526,.181,.05),(.234,.558,.148,.12),
               (.303,.556,-.047,.121),(.251,.577,-.241,.107),(.091,.596,-.391,.04)],up,.87,s)
    swoop()
    cuff([Vector((0,.51,-.316)),Vector((0,.804,-.65))],.532,.212,.066,'Binding',gold)
    for j in range(-4,5):
        x = j*.067
        t = abs(j)/4
        h = .913-.155*t+.018*sin(2*j)
        strand('Pony / fall', (plum,iris,plum,dark)[j%4],[
            (.19*x,.606,-.393,.06),(.489*x,.776-.036*t,-.537,.105),
            (.82*x,h,-.738,.118),(x,h-.076,-.946+.047*t,.149),
            (1.046*x,.503-.058*t,-1.043+.071*t,.143),(.91*x,.178+.046*j,-1.052+.111*t,.123),
            (1.11*x-.036,-.127+.044*j+.066*t,-.946+.083*t,.106),
            (1.24*x-.004,-.332+.037*j+.071*t,-.962+.058*t,.069),
            (1.091*x+.065,-.443+.061*j+.116*t,-1.081+.022*t,.008)
        ], (0,0,-1),.86,twist=.97*x)
    for s in sides:
        strand('Pony / crest', orchid if s<0 else iris, [
            (.041,.674,-.452,.033),(.114,.818,-.571,.097),(.182,.85,-.815,.111),
            (.236,.753,-1.007,.116),(.259,.631,-1.053,.104),(.294,.518,-1.089,.079),
            (.341,.476,-1.148,.051),(.411,.544,-1.196,.008)
        ],(1,0,-1),.77,s,twist=.86)


def long_back(number):
    bob = number in (7,8)
    wave = number == 12
    straight = number == 10
    for j in range(-7,8):
        a = j*.224
        x,z = sin(a),-cos(a)
        d = abs(j)/7
        h = .022*sin(j*4.73+.5)
        w = .136 if not wave else .142
        rows = [(.048*x,.559,.172,.045),(.184*x,.612+h*.4,z*.207+.052,.097),
                (.347*x,.531+h,z*.384+.044*d,.129),
                (.479*x,.323+h,z*.497+.068*d-.062,.141),
                (.535*x,.084,z*.531-.124,w)]
        if bob:
            rows.extend([(.595*x,-.164,z*.56-.148,w),(.596*x,-.308+h,z*.523-.161,w),
                         (.543*x,-.44+h,z*.437-.159,.123),(.395*x,-.49+h,z*.321-.124,.073),
                         (.325*x,-.411+.136*d,z*.286-.112,.015)])
        elif wave:
            for k in range(12):
                angle = k*1.147+j*.572+.381*sin(2.1*j)+.26*sin(k*1.13+j)
                r = .56+.057*cos(angle)+.097*k/11+.046*sin(3.83*j)
                swirl = .113*sin(angle)
                rows.append((r*x+swirl*z, -.026-k*.092+h, r*z-swirl*x-.167-.148*k/11,
                             w if k<9 else (.108,.064,.009)[k-9]))
        else:
            end = (-1.14 if straight else -.895)+h+.028*d
            rows.extend([(.566*x+.037*sin(j*2),-.204,z*.548-.172,w),
                         (.553*x+.058*sin(j*2.7),-.463,z*.579-.196,w),
                         (.581*x+.043*sin(j*2.2),end+.243,z*.554-.249,w),
                         (.604*x+.029*cos(j*2.1),end+.101,z*.52-.282,.111),
                         (.571*x+.033*cos(j*2),end,z*.467-.261,.068),
                         (.479*x,end+.036,z*.42-.178,.012)])
        strand('Fall / center' if d<.6 else 'Fall / sides', (plum,iris,plum,plum,plum)[j%5],
               rows,(x,0,z),.84,twist=.58*sin(j*2),drape=not bob)
    for s in sides:
        # A tucked inner section gives the bob and shoulder-length cuts a turned hem.
        if not wave:
            end = -.497 if bob else -.943 if straight else -.831
            strand('Hem', plum,[(.352,.291,.037,.037),(.451,.016,-.167,.148),
                   (.524,end*.584,-.172,.172),(.48,end*.866,-.096,.159),
                   (.411,end,.012,.097),(.27,end+.046,.125,.021)],
                   (1,0,0),.86,s,drape=not bob)


def bangs(straight):
    for j in range(-3,4):
        x = j*.107
        h = (.081+.044*abs(j)+.014*sin(j*3.51) if straight else .239-.011*abs(j))
        dx = (.049*cos(j*1.37) if straight else -.009)
        strand('Fringe',iris if j in (-2,1) else plum, [
            (x*.09,.556,.118,.032),(x*.51,.597,.313,.088),
            (x*.835,.473,.461-x*x*.74,.101),
            (x,.351,.531-x*x,.097),
            (x+dx*.37,h+.062,.556-x*x,.083),
            (x+dx,h,.549-x*x,.022 if straight else .081),
            (x+dx,h-.018,.511-x*x,.008 if straight else .069)
        ],front,.724,twist=.157*j)
    for s in sides:
        strand('Bangs / outer', iris, [
            (.054,.571,.127,.032),(.234,.539,.302,.107),(.366,.367,.36,.124),
            (.451,.19,.297,.081),(.478,.06,.23,.049),(.487,-.012,.186,.009)
        ],(1,0,1),.79,s)
        strand('Face frame',iris,[
            (.217,.426,.261,.034),(.418,.26,.281,.092),(.463,.038,.243,.079),
            (.443,-.179,.244,.063),(.429,-.48 if straight else -.368,.265,.057),
            (.42 if straight else .363,-.728 if straight else -.469,.35,.041),
            (.344 if straight else .254,-.819 if straight else -.466,.402,.008)
        ],(1,0,.71),.81,s,drape=straight)


def shoulder(number):
    for s in sides:
        if number==12:
            for j in range(3):
                points = [(.117,.508,.239,.049),(.329,.432,.332,.124),
                    (.474,.252,.283,.109),(.561,.153,.142,.098),(.594,.047,-.025,.093),
                    (.552,-.103,-.114,.091),(.607,-.219,-.08,.096),(.69,-.322,.063,.103),
                    (.648,-.443,.176,.106),(.509,-.537,.271,.103),(.476,-.638,.362,.101),
                    (.532,-.739,.422,.091),(.664,-.822,.456,.092),(.686,-.934,.44,.081),
                    (.594,-1.018,.418,.063),(.486,-1.013,.409,.044),(.456,-.929,.406,.008)]
                strand('Ringlets', (orchid,plum,iris)[j],
                    [(x+.077*j+.032*sin(k+j*s), y+.046*j+.035*s*sin(k+j), z-.251*j,w*(1-.082*j)) for k,(x,y,z,w) in enumerate(points)],
                    (1,0,.57),.96,s,twist=.52,drape=True)
        else:
            bob = number == 8
            rows = [(.083,.513,.162,.031),(.256,.442,.251,.119),(.44,.266,.223,.118),
                    (.561,.104,.162,.095),(.607,.012,-.026,.091)]
            if bob:
                rows.extend([(.62,-.173,-.128,.083),(.557,-.316,-.112,.079),
                             (.501,-.39,-.087,.051),(.405,-.427,-.042,.009)])
            else:
                rows.extend([(.566,-.231,-.115,.099),(.528,-.468,-.032,.128),
                             (.551,-.665,.154,.114),(.444,-.784,.358,.092),(.284,-.781,.43,.009)])
                strand('Kick',iris,[(.482,-.158,-.191,.042),(.575,-.426,-.128,.094),
                    (.658,-.645,-.136,.077),(.714,-.711,-.119,.043),(.769,-.696,-.075,.008)],
                    (1,0,.33),.86,s,drape=True)
            strand('Contour',iris,rows,(1,0,.41),.83,s,drape=not bob)


for number, title in enumerate(titles,1):
    layers = {}
    cap(number<=2,number==2)
    if number==2:
        fade_top()
    elif number in (3,4):
        temples()
        feather_back(.133 if number==3 else 0.)
        if number==3:
            swoop()
        else:
            part()
    elif number in (5,13):
        curls(number==13)
    elif number in (6,14):
        locs(number==14)
    elif number==11:
        ponytail()
    elif number in (7,8,9,10,12):
        long_back(number)
        if number in (7,10):
            bangs(number==10)
        else:
            part({8:.101,9:0,12:.061}[number],number!=8)
            shoulder(number)
    group = collection(library, f'{number:03}   {title}')
    for item in layers.values():
        item.build(group, number)
    print(group.name, sum(layer.count for layer in layers.values()), 'islands',flush=True)


# A small portrait set. Empties and lights stay out of the modelling viewport.
studio = collection(scene.collection, '02  Portrait studio')
scene.world = bpy.data.worlds.new('Lilac cyclorama')
bg = scene.world.node_tree.nodes.get('Background')
bg.inputs['Color'].default_value = (.698,.566,.911,1)
bg.inputs['Strength'].default_value = 1.0


def aim(obj, at):
    obj.rotation_euler = (Vector(at)-obj.location).to_track_quat('-Z','Y').to_euler()


for key, position, power, size, color in [
        ('Key',(-1.2,-1.6,3.3),64,1.8,(1.,.922,.862)),
        ('Bounce',(1.7,-1.,1.56),32,1.57,(.907,.94,1.)),
        ('Rim',(.96,1.2,2.29),72,1.27,(.955,.819,1.)),
        ('Top',(-1.1,.72,2.4),40,1.08,(1.,.831,.895))]:
    data = bpy.data.lights.new(key, 'AREA')
    data.energy, data.size, data.color, data.shape = power,size,color,'DISK'
    light = bpy.data.objects.new(key, data)
    studio.objects.link(light)
    light.location = position
    aim(light, origin)
    light.hide_set(True)

camera = bpy.data.objects.new('Portrait', bpy.data.cameras.new('Portrait'))
studio.objects.link(camera)
camera.data.type = 'ORTHO'
camera.data.ortho_scale = .568
camera.location = (-1.65,-2.6,1.58)
aim(camera, world((0,-.035,-.103)))
scene.camera = camera
camera.hide_set(True)
scene.render.engine = 'CYCLES'
scene.cycles.samples = 32
scene.cycles.max_bounces = 4
scene.cycles.use_denoising = True
scene.render.resolution_x = scene.render.resolution_y = 1080
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.filepath = '//../checks/portrait-'
scene.view_settings.view_transform = 'Standard'
scene.view_settings.exposure = -.22
scene.name = 'REO   /   Master Hair'
note = bpy.data.texts.new('START HERE  -  Master Hair')
note.write('REO   /   MASTER HAIR\n\nSelect 00  HAIR SELECTOR in the Outliner.\n'
           'Object Properties > Custom Properties > Style   (0-14)\n'
           'The same number drives visibility in the viewport and in renders.\n'
           'Tab on a visible hair mesh and hover + L to select a lock.\n'
           'F12 renders the portrait camera. Use 0 for the original Drift.\n\n')
for i, title in enumerate(titles,1):
    note.write(f'{i:03}    {title:<14}    in-game slot {i+10}\n')
bpy.ops.object.select_all(action='DESELECT')
control.select_set(True)
bpy.context.view_layer.objects.active = control
bpy.context.view_layer.update()
for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type == 'VIEW_3D':
            space = area.spaces.active
            space.region_3d.view_location = world((0,-.115,-.055))
            space.region_3d.view_rotation = Quaternion((0,0,1),-.39) @ Quaternion((1,0,0),1.47)
            space.region_3d.view_distance = .94
            space.region_3d.view_perspective = 'ORTHO'
            space.shading.type = 'SOLID'
            space.shading.color_type = 'VERTEX'
            space.shading.show_cavity = True
            space.shading.cavity_type = 'BOTH'
            space.shading.curvature_ridge_factor = .44
            space.shading.curvature_valley_factor = .77
            space.overlay.show_cursor = False
            space.overlay.show_relationship_lines = False
        elif area.type == 'PROPERTIES' and screen.name=='Layout':
            area.spaces.active.context = 'OBJECT'
bpy.context.preferences.filepaths.save_version = 0
bpy.context.preferences.filepaths.file_preview_type = 'NONE'
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT / 'models/REO_MasterHair_001-014.blend'), compress=True)
