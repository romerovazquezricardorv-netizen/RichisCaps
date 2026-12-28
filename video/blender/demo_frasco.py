"""Prueba de animación 3D en Blender (Cycles): un frasco de vidrio con ojos y esqueleto,
píldoras que caen con física de cuerpos rígidos y pétalos que bajan flotando.

Uso (con bpy instalado: pip install bpy==5.3.1):
  python demo_frasco.py --salida <carpeta_cuadros> [--muestras 40] [--cuadros 1-600] [--lista 60,200,...] [--res 1.0] [--blend archivo.blend]
"""
import bpy, bmesh, math, random, sys, os, addon_utils
from mathutils import Vector, Euler

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else sys.argv[1:]
def arg(n, d=None):
    return args[args.index(n) + 1] if n in args else d
SALIDA = arg('--salida', '/tmp/frasco')
MUESTRAS = int(arg('--muestras', '12'))
RES = float(arg('--res', '1.0'))
C0, C1 = map(int, arg('--cuadros', '1-600').split('-'))
LISTA = [int(x) for x in arg('--lista', '').split(',') if x]
K = 1.2   # el guion de movimientos dura 12 s y se toca en 10 s
FPS = 60
random.seed(4)

addon_utils.enable('cycles', default_set=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
S.render.fps = FPS
S.frame_start, S.frame_end = 1, 600
T = lambda s: 1 + round(s / K * FPS)      # segundo del guion -> cuadro

# ------------------------------------------------------------------ materiales
def mat(nombre, color, rough=0.5, metal=0.0, trans=0.0, ior=1.45, coat=0.0, emis=None, alpha=1.0):
    m = bpy.data.materials.new(nombre)
    try: m.use_nodes = True
    except Exception: pass
    p = m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value = (*color, 1)
    p.inputs['Roughness'].default_value = rough
    p.inputs['Metallic'].default_value = metal
    p.inputs['Transmission Weight'].default_value = trans
    p.inputs['IOR'].default_value = ior
    p.inputs['Coat Weight'].default_value = coat
    if emis:
        p.inputs['Emission Color'].default_value = (*emis[0], 1); p.inputs['Emission Strength'].default_value = emis[1]
    return m

def hexc(h):  # color sRGB -> lineal
    c = [((h >> s) & 255) / 255 for s in (16, 8, 0)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)

def ruido(m, escala=40, fuerza=0.15):
    """Textura de ruido sutil en la rugosidad y en el relieve (superficie no perfecta)."""
    nt = m.node_tree; p = nt.nodes['Principled BSDF']
    n = nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = escala; n.inputs['Detail'].default_value = 6
    b = nt.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = fuerza; b.inputs['Distance'].default_value = 0.02
    nt.links.new(n.outputs['Fac'], b.inputs['Height']); nt.links.new(b.outputs['Normal'], p.inputs['Normal'])
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['To Min'].default_value = p.inputs['Roughness'].default_value * 0.7
    mr.inputs['To Max'].default_value = min(1, p.inputs['Roughness'].default_value * 1.4)
    nt.links.new(n.outputs['Fac'], mr.inputs['Value']); nt.links.new(mr.outputs['Result'], p.inputs['Roughness'])
    return m

VIDRIO = mat('vidrio', (1, 1, 1), rough=0.03, trans=1.0, ior=1.47)
LIQUIDO = mat('liquido', hexc(0xf0a23c), rough=0.02, trans=1.0, ior=1.36)
ORO = ruido(mat('oro', hexc(0xd9a646), rough=0.22, metal=1.0), 60, 0.05)
PISO = ruido(mat('piso', hexc(0xf1e6d4), rough=0.35, coat=0.3), 8, 0.08)
FONDO = mat('fondo', hexc(0xf6d9c4), rough=0.8)
BLANCO = mat('blanco_ojo', hexc(0xfbf8f2), rough=0.25, coat=0.6)
NEGRO = mat('pupila', hexc(0x151515), rough=0.15, coat=1.0)
ETIQ = ruido(mat('etiqueta', hexc(0xf6efe2), rough=0.6), 120, 0.2)
PET = mat('petalo', hexc(0xe8506a), rough=0.45)
try:
    PET.node_tree.nodes['Principled BSDF'].inputs['Subsurface Weight'].default_value = 0.4
except Exception: pass
PILS = [(hexc(a), hexc(b)) for a, b in [(0xe0342a, 0xfff1e0), (0x47b39a, 0xfff1e0), (0x8e5bd8, 0xffd27a), (0x3f7fd0, 0xfff1e0), (0xffb347, 0xe0342a)]]

def obj_de(bm, nombre, m=None):
    me = bpy.data.meshes.new(nombre); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(nombre, me); S.collection.objects.link(o)
    if m: o.data.materials.append(m)
    return o

def suave(o, nivel=2):
    for p in o.data.polygons: p.use_smooth = True
    if nivel: o.modifiers.new('sub', 'SUBSURF').levels = nivel; o.modifiers['sub'].render_levels = nivel
    return o

def caja_redonda(nombre, w, d, h, bisel, m, z0=0.0):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts: v.co = Vector((v.co.x * w, v.co.y * d, v.co.z * h + h / 2 + z0))
    o = obj_de(bm, nombre, m)
    b = o.modifiers.new('bisel', 'BEVEL'); b.width = bisel; b.segments = 6; b.limit_method = 'NONE'
    for p in o.data.polygons: p.use_smooth = True
    try: o.data.shade_smooth()
    except Exception: pass
    return o

# ------------------------------------------------------------------ escenario: piso con fondo curvo (ciclorama)
bm = bmesh.new(); R = 2.5; perfil = [(-6.0, 0.0)]
for i in range(13):
    a = i / 12 * math.pi / 2; perfil.append((3.0 + math.sin(a) * R, R - math.cos(a) * R))
perfil.append((3.0 + R, 9.0))
filas = []
for x in (-8, 8):
    filas.append([bm.verts.new((x, y, z)) for y, z in perfil])
for j in range(len(perfil) - 1):
    bm.faces.new((filas[0][j], filas[1][j], filas[1][j + 1], filas[0][j + 1]))
cyc = obj_de(bm, 'ciclorama', PISO); suave(cyc, 0)

# ------------------------------------------------------------------ frasco con ojos y esqueleto
FW, FD, FH = 0.95, 0.55, 1.25
cuerpo = caja_redonda('frasco', FW, FD, FH, 0.16, VIDRIO)
liquido = caja_redonda('liquido', FW - 0.12, FD - 0.12, FH * 0.8, 0.1, LIQUIDO, z0=0.06)
cuello = caja_redonda('cuello', 0.2, 0.2, 0.14, 0.03, ORO, z0=FH - 0.02)
tapa = caja_redonda('tapa', 0.42, 0.42, 0.36, 0.08, ORO, z0=FH + 0.1)
etiqueta = caja_redonda('etiqueta', 0.62, 0.012, 0.22, 0.004, ETIQ, z0=0.28)
etiqueta.location.y = -FD / 2 - 0.004
linea = caja_redonda('linea', 0.5, 0.014, 0.018, 0.003, ORO, z0=0.42); linea.location.y = -FD / 2 - 0.006
ojos, pupilas, parpados = [], [], []
for k in (-1, 1):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.12, location=(k * 0.2, -FD / 2 - 0.02, 0.9), segments=32, ring_count=16)
    o = bpy.context.object; o.scale = (1, 0.45, 1.12); o.data.materials.append(BLANCO); suave(o, 1); ojos.append(o)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.062, location=(k * 0.2, -FD / 2 - 0.068, 0.885), segments=24, ring_count=12)
    p = bpy.context.object; p.scale = (1, 0.4, 1.08); p.data.materials.append(NEGRO); suave(p, 1); pupilas.append(p)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.008 * 2.6, location=(k * 0.2 + 0.024, -FD / 2 - 0.09, 0.915), segments=12, ring_count=6)
    brillo = bpy.context.object; brillo.data.materials.append(mat('brillo', (1, 1, 1), emis=((1, 1, 1), 3))); brillo.parent = p; brillo.matrix_parent_inverse = p.matrix_world.inverted()
    # párpado: mitad superior de esfera del color del vidrio teñido, baja al parpadear
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.128, location=(k * 0.2, -FD / 2 - 0.02, 0.9), segments=32, ring_count=16)
    pa = bpy.context.object; pa.scale = (1.02, 0.5, 0.02); pa.location.z = 1.04; pa.data.materials.append(mat('parpado', hexc(0xe6b35a), rough=0.3)); suave(pa, 1); parpados.append(pa)
# boca: media dona
bpy.ops.mesh.primitive_torus_add(major_radius=0.07, minor_radius=0.014, location=(0, -FD / 2 - 0.012, 0.72), rotation=(math.pi / 2, 0, 0))
boca = bpy.context.object; boca.data.materials.append(NEGRO)
bm = bmesh.new(); bm.from_mesh(boca.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > 0.001], context='VERTS'); bm.to_mesh(boca.data); bm.free()

# esqueleto: raíz -> cuerpo bajo -> cuerpo alto -> cabeza (tapa)
arm_d = bpy.data.armatures.new('esqueleto'); arm = bpy.data.objects.new('esqueleto', arm_d); S.collection.objects.link(arm)
bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode='EDIT')
huesos = [('raiz', (0, 0, 0), (0, 0, 0.05), None), ('bajo', (0, 0, 0.02), (0, 0, 0.6), 'raiz'),
          ('alto', (0, 0, 0.6), (0, 0, 1.2), 'bajo'), ('cabeza', (0, 0, 1.2), (0, 0, 1.6), 'alto')]
for n, a, b, pa in huesos:
    e = arm_d.edit_bones.new(n); e.head, e.tail = a, b
    if pa: e.parent = arm_d.edit_bones[pa]; e.use_connect = n != 'bajo'
bpy.ops.object.mode_set(mode='OBJECT')
piel = [cuerpo, liquido, etiqueta, linea, *ojos, *parpados, boca]
for o in piel + [cuello, tapa, *pupilas]:
    o.parent = arm
# pesos: el frasco se dobla suave entre "bajo" y "alto"; cuello y tapa siguen a "cabeza"
def pesar(o, fijo=None):
    m = o.modifiers.new('esq', 'ARMATURE'); m.object = arm
    vg = {n: o.vertex_groups.new(name=n) for n in ('bajo', 'alto', 'cabeza')}
    mw = o.matrix_world
    for v in o.data.vertices:
        z = (mw @ v.co).z
        if fijo: vg[fijo].add([v.index], 1.0, 'REPLACE'); continue
        t = max(0.0, min(1.0, (z - 0.25) / 0.7))
        vg['bajo'].add([v.index], 1 - t, 'REPLACE'); vg['alto'].add([v.index], t, 'REPLACE')
for o in piel:
    pesar(o)
for o in (cuello, tapa):
    pesar(o, 'cabeza')
for p in pupilas:
    pesar(p)

# ------------------------------------------------------------------ animación del frasco (pose por cuadro)
pb = arm.pose.bones
for b in pb: b.rotation_mode = 'XYZ'
def ease(x): x = max(0, min(1, x)); return x * x * (3 - 2 * x)
def pose(t):
    """Pose del frasco en el segundo t: salto con anticipación, aterrizaje con aplastamiento, mira las píldoras, se inclina."""
    z = sx = 0.0; sz = 1.0; lean = 0.0; tw = 0.0; head = 0.0
    # respiración
    sz += math.sin(t * 2.4) * 0.012
    # salto: anticipación 1.2-1.5, vuelo 1.5-2.1 (parábola), aterriza y absorbe 2.1-2.5
    if 1.2 <= t < 1.5: k = ease((t - 1.2) / 0.3); sz -= 0.16 * k
    elif 1.5 <= t < 2.1:
        u = (t - 1.5) / 0.6; z = 4 * 0.75 * u * (1 - u); sz += 0.12 * math.sin(u * math.pi); tw = u * 2 * math.pi
    elif 2.1 <= t < 2.6: k = (t - 2.1) / 0.5; sz -= 0.2 * math.exp(-5 * k) * math.cos(k * 9)
    # mira las píldoras que caen (3-6.5 s) y se agacha al final
    if 3.0 <= t < 6.5: lean = math.sin((t - 3.0) * 1.8) * 0.12; head = math.sin((t - 3.0) * 2.4) * 0.15
    if t >= 9.0: k = ease((t - 9.0) / 0.8) - ease((t - 10.6) / 0.8); lean = -0.35 * k
    return z, sz, lean, tw, head
def ojo_dir(t):
    if t < 3.0: return 0.0, 0.0
    if t < 6.5: return math.sin(t * 1.3) * 0.03, 0.03 + 0.015 * math.sin(t * 2.1)
    if t < 9.0: return 0.02 * math.sin(t * 0.9), 0.025
    return 0.0, -0.01
parpadeos = [0.8, 2.9, 5.2, 7.6, 10.2, 11.4]
for f in range(1, 601):
    t = (f - 1) / FPS * K
    z, sz, lean, tw, head = pose(t)
    arm.location = (0, 0, z); arm.rotation_euler = (0, 0, tw)
    arm.keyframe_insert('location', frame=f); arm.keyframe_insert('rotation_euler', frame=f)
    pb['bajo'].scale = (1 + (1 - sz) * 0.6, 1 + (1 - sz) * 0.6, sz); pb['bajo'].rotation_euler = (lean * 0.4, 0, 0)
    pb['alto'].rotation_euler = (lean * 0.6, 0, 0); pb['cabeza'].rotation_euler = (0, 0, head)
    for n in ('bajo', 'alto', 'cabeza'):
        pb[n].keyframe_insert('scale', frame=f); pb[n].keyframe_insert('rotation_euler', frame=f)
    dx, dz = ojo_dir(t)
    for k, p in zip((-1, 1), pupilas):
        p.location = (k * 0.2 + dx, -FD / 2 - 0.068, 0.885 + dz); p.keyframe_insert('location', frame=f)
    cerrado = max([max(0, 1 - abs(t - b) / 0.07) for b in parpadeos] + [0])
    for pa in parpados:
        pa.scale = (1.02, 0.5, 0.02 + 0.98 * cerrado); pa.location.z = 1.04 - 0.14 * cerrado
        pa.keyframe_insert('scale', frame=f); pa.keyframe_insert('location', frame=f)

# ------------------------------------------------------------------ física: píldoras y pétalos (cuerpos rígidos de Blender)
bpy.ops.rigidbody.world_add(); rbw = S.rigidbody_world
rbw.point_cache.frame_start, rbw.point_cache.frame_end = 1, 600
if hasattr(rbw, 'substeps_per_frame'): rbw.substeps_per_frame = 4
rbw.solver_iterations = 20
def rigido(o, tipo='ACTIVE', forma='CONVEX_HULL', masa=0.1, rebote=0.3, friccion=0.5, damp=0.04, adamp=0.1):
    bpy.context.view_layer.objects.active = o; o.select_set(True); bpy.ops.rigidbody.object_add(type=tipo)
    r = o.rigid_body; r.collision_shape = forma; r.mass = masa; r.restitution = rebote; r.friction = friccion
    r.linear_damping = damp; r.angular_damping = adamp; o.select_set(False); return r
rigido(cyc, 'PASSIVE', 'MESH', rebote=0.5, friccion=0.6)
# el frasco choca con lo que cae: colisionador animado (caja que sigue al frasco)
choque = caja_redonda('choque_frasco', FW, FD, FH + 0.45, 0.1, None); choque.parent = arm; choque.hide_render = True; choque.display_type = 'WIRE'
r = rigido(choque, 'PASSIVE', 'CONVEX_HULL', rebote=0.4); r.kinematic = True

def soltar(r, t):
    """El cuerpo queda quieto arriba (fuera de cuadro) y desde el segundo t lo maneja la física."""
    r.kinematic = True; r.keyframe_insert('kinematic', frame=1); r.keyframe_insert('kinematic', frame=T(t) - 1)
    r.kinematic = False; r.keyframe_insert('kinematic', frame=T(t))
def pildora(c1, c2, r=0.085, largo=0.24):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=16, radius=r)
    for v in bm.verts: v.co.z += (largo / 2) * (1 if v.co.z >= 0 else -1)
    o = obj_de(bm, 'pildora'); o.data.materials.append(mat('p1', c1, rough=0.25, coat=0.8)); o.data.materials.append(mat('p2', c2, rough=0.3, coat=0.8))
    for p in o.data.polygons: p.material_index = 0 if p.center.z >= 0 else 1; p.use_smooth = True
    return o
cae = []
for i in range(14):
    c1, c2 = PILS[i % len(PILS)]; o = pildora(c1, c2)
    o.location = (random.uniform(-1.5, 1.5), random.uniform(-1.1, 0.6), 4.2 + random.uniform(0, 0.8))
    o.rotation_euler = (random.uniform(0, 6), random.uniform(0, 6), random.uniform(0, 6))
    r = rigido(o, forma='CAPSULE', masa=0.05, rebote=0.55, friccion=0.5, damp=0.02, adamp=0.15)
    soltar(r, 3.0 + i * 0.18)
# pétalos: hojas curvas que bajan lentas (mucho rozamiento con el aire)
def petalo():
    bm = bmesh.new()
    pts = [(math.sin(a) * 0.09 * (1 - 0.35 * math.cos(a)), math.cos(a) * 0.13, 0) for a in [i / 16 * 2 * math.pi for i in range(16)]]
    vs = [bm.verts.new(p) for p in pts]; f = bm.faces.new(vs)
    bmesh.ops.triangulate(bm, faces=[f]); bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=2, use_grid_fill=True)
    for v in bm.verts: v.co.z = (v.co.x ** 2) * 3.5 + (v.co.y ** 2) * 0.8
    o = obj_de(bm, 'petalo', PET); s = o.modifiers.new('grosor', 'SOLIDIFY'); s.thickness = 0.008
    for p in o.data.polygons: p.use_smooth = True
    return o
for i in range(26):
    o = petalo(); o.location = (random.uniform(-1.8, 1.8), random.uniform(-1.5, 1.0), 4.0 + random.uniform(0, 1.2))
    o.rotation_euler = (random.uniform(0, 6), random.uniform(0, 6), random.uniform(0, 6))
    r = rigido(o, forma='CONVEX_HULL', masa=0.004, rebote=0.1, friccion=0.8, damp=0.9, adamp=0.6)
    soltar(r, 6.3 + i * 0.1)

# ------------------------------------------------------------------ luces y cámara
def luz(nombre, tipo, loc, energia, color=(1, 1, 1), tam=1.0, mira=(0, 0, 0.8)):
    d = bpy.data.lights.new(nombre, tipo); d.energy = energia; d.color = color
    if tipo == 'AREA': d.size = tam
    o = bpy.data.objects.new(nombre, d); S.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(mira) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
luz('clave', 'AREA', (-3.0, -3.5, 4.5), 900, (1, 0.95, 0.88), 3.0)
luz('relleno', 'AREA', (3.5, -2.5, 2.0), 260, (0.88, 0.93, 1), 3.0)
luz('borde', 'AREA', (0.5, 3.2, 3.2), 700, (1, 0.92, 0.85), 1.6)
luz('fondo', 'AREA', (0, 4.5, 0.6), 400, hexc(0xffd9b8), 5.0, mira=(0, 6, 2))
w = bpy.data.worlds.new('mundo'); S.world = w
try: w.use_nodes = True
except Exception: pass
w.node_tree.nodes['Background'].inputs['Color'].default_value = (*hexc(0xf6e2d0), 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.35

cam_d = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', cam_d); S.collection.objects.link(cam); S.camera = cam
cam_d.lens = 50; cam_d.dof.use_dof = True; cam_d.dof.aperture_fstop = 2.8
foco = bpy.data.objects.new('foco', None); S.collection.objects.link(foco); cam_d.dof.focus_object = foco
for f in range(1, 601):
    t = (f - 1) / FPS * K
    if t < 3.0: a, r, h, tz = -0.15 + 0.1 * ease(t / 3), 6.2 - 0.8 * ease(t / 3), 1.6, 0.9
    elif t < 6.5: k = ease((t - 3) / 3.5); a, r, h, tz = -0.05 + 0.5 * k, 5.4 + 1.6 * k, 1.6 + 0.7 * k, 0.9
    elif t < 9.0: k = ease((t - 6.5) / 2.5); a, r, h, tz = 0.45 - 0.75 * k, 7.0 - 1.2 * k, 2.3 - 0.4 * k, 0.8
    else: k = ease((t - 9) / 3); a, r, h, tz = -0.3 + 0.2 * k, 5.8 - 1.6 * k, 1.9 - 0.5 * k, 0.95
    cam.location = (math.sin(a) * r, -math.cos(a) * r, h)
    cam.rotation_euler = (Vector((0, 0, tz)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    cam.keyframe_insert('location', frame=f); cam.keyframe_insert('rotation_euler', frame=f)
    foco.location = (0, -0.3, tz); foco.keyframe_insert('location', frame=f)

# ------------------------------------------------------------------ render
S.render.engine = 'CYCLES'; S.cycles.device = 'CPU'; S.cycles.samples = MUESTRAS
S.cycles.use_denoising = True
try: S.cycles.denoiser = 'OPENIMAGEDENOISE'
except Exception: pass
S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = 0.05; S.render.use_persistent_data = True
S.cycles.max_bounces = 6; S.cycles.transmission_bounces = 6; S.cycles.glossy_bounces = 2; S.cycles.diffuse_bounces = 1
S.cycles.caustics_reflective = False; S.cycles.caustics_refractive = False
S.render.resolution_x, S.render.resolution_y = int(1080 * RES), int(1920 * RES)
S.render.image_settings.file_format = 'JPEG'; S.render.image_settings.quality = 93
S.render.use_motion_blur = True; S.render.motion_blur_shutter = 0.4
try: S.view_settings.view_transform = 'AgX'; S.view_settings.look = 'AgX - Medium High Contrast'
except Exception: pass
os.makedirs(SALIDA, exist_ok=True)
if arg('--blend'): bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(arg('--blend')))
os.makedirs(SALIDA, exist_ok=True)
import time
if LISTA: C1 = max(LISTA)
for f in range(1, C1 + 1):
    S.frame_set(f)                      # la física avanza cuadro por cuadro desde el 1
    if (f not in LISTA) if LISTA else f < C0: continue
    out = os.path.join(SALIDA, f'{f:05d}.jpg')
    if os.path.exists(out): continue
    t0 = time.time(); S.render.filepath = out; bpy.ops.render.render(write_still=True)
    print(f'cuadro {f} {time.time() - t0:.1f}s', flush=True)
