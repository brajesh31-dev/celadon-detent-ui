import bpy, math, os, random, sys
from mathutils import Vector
from math import sin,cos,pi
out=sys.argv[sys.argv.index('--')+1]; mode=sys.argv[sys.argv.index('--')+2]
os.makedirs(out,exist_ok=True)
seed=random.Random(623)
def rnd(a,b):return seed.uniform(a,b)
def get():return bpy.context.object
def mat(name, rgb, rough, metal=0, grain=.16):
 m=bpy.data.materials.new(name);m.diffuse_color=(*rgb,1);m.use_nodes=True
 nt=m.node_tree;p=nt.nodes.get('Principled BSDF');p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal
 if metal<.1 and rough<.45:p.inputs['Coat Weight'].default_value=.23
 tex=nt.nodes.new('ShaderNodeTexNoise');tex.inputs['Scale'].default_value=64;tex.inputs['Detail'].default_value=3
 col=nt.nodes.new('ShaderNodeValToRGB')
 col.color_ramp.elements[0].position=.25;col.color_ramp.elements[0].color=tuple(c*(1-grain) for c in rgb)+(1,)
 col.color_ramp.elements[1].position=.74;col.color_ramp.elements[1].color=tuple(min(1,c*(1+grain)) for c in rgb)+(1,)
 nt.links.new(tex.outputs['Fac'],col.inputs[0]);nt.links.new(col.outputs[0],p.inputs['Base Color'])
 bump=nt.nodes.new('ShaderNodeBump');bump.inputs['Strength'].default_value=.26;bump.inputs['Distance'].default_value=.017
 nt.links.new(tex.outputs['Fac'],bump.inputs['Height']);nt.links.new(bump.outputs[0],p.inputs['Normal'])
 return m
def put(o,m):
 if m:o.data.materials.append(m)
 return o
def bevel(o,w,s=3):
 b=o.modifiers.new('Soft workshop edges','BEVEL');b.width=w;b.segments=s
 wn=o.modifiers.new('Weighted tangents','WEIGHTED_NORMAL');wn.keep_sharp=True
 return o
def cube(name,xyz,dims,m,w=.06,rot=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=xyz);o=get();o.name=name;o.dimensions=dims
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.rotation_euler.z=rot
 return put(bevel(o,w),m)
def ring(name,loc,profile,m,N=66,w=0):
 verts=[];faces=[]
 for ra,z in profile:
  for i in range(N):
   a=i*2*pi/N
   verts.append((loc[0]+ra*cos(a),loc[1]+ra*sin(a),loc[2]+z))
 for j in range(len(profile)-1):
  for i in range(N):
   p=j*N+i;q=j*N+(i+1)%N;faces.append((p,q,q+N,p+N))
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update()
 o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o)
 for p in mesh.polygons:p.use_smooth=True
 bpy.context.view_layer.objects.active=o;o.select_set(True)
 bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');o.select_set(False)
 if w:bevel(o,w,2)
 return put(o,m)
def tube(name,points,r,m):
 cur=bpy.data.curves.new(name,'CURVE');cur.dimensions='3D';cur.bevel_depth=r;cur.bevel_resolution=3
 sp=cur.splines.new('POLY');sp.points.add(len(points)-1)
 for v,c in zip(sp.points,points):v.co=(*c,1)
 o=bpy.data.objects.new(name,cur);bpy.context.collection.objects.link(o);return put(o,m)
def sphere(name,xyz,dims,m):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=16,location=xyz);o=get();o.name=name;o.scale=dims
 for f in o.data.polygons:f.use_smooth=True
 return put(o,m)
def bulb(name,xyz,target,color,power,size):
 bpy.ops.object.light_add(type='AREA',location=xyz);o=get();o.name=name;o.data.energy=power;o.data.color=color;o.data.shape='DISK';o.data.size=size
 o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def shot(target, xyz, scale,res):
 bpy.ops.object.camera_add(location=xyz);c=get();sc=bpy.context.scene;sc.camera=c;c.data.type='ORTHO';c.data.ortho_scale=scale;c.rotation_euler=(Vector(target)-c.location).to_track_quat('-Z','Y').to_euler()
 sc.render.engine='CYCLES';sc.cycles.samples=24;sc.cycles.use_denoising=False
 sc.render.resolution_percentage=100;sc.render.resolution_x=res[0];sc.render.resolution_y=res[1];sc.render.film_transparent=True
 sc.render.image_settings.file_format='PNG';sc.render.image_settings.color_mode='RGBA'
 sc.world.color=(.2,.2,.2)
 bulb('Raking softbox',(-3,-5,8),(0,0,1),(1,.78,.57),750,4)
 bulb('Window bounce',(4,1,7),(0,0,1),(.71,.83,1),680,4)
 bulb('Warm south rim',(1,-4,2),(0,0,1),(1,.67,.36),110,2)
 return sc
def init():
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 global oak, bronze, black, cream, jade, plum, lapis, moss, white, tan
 oak=mat('Oiled oak with saw marks',(.21,.095,.035),.69)
 bronze=mat('Hand burnished bronze',(.50,.24,.058),.30,.70)
 black=mat('Worn graphite',(.038,.044,.039),.40,.35)
 cream=mat('Pale glazed stoneware',(.73,.58,.36),.23)
 jade=mat('Iron celadon',(.12,.35,.23),.21,grain=.32)
 plum=mat('Oxide glaze',(.31,.087,.071),.27,grain=.37)
 lapis=mat('Cobalt oxide',(.045,.129,.25),.26,grain=.28)
 moss=mat('Ash-green glaze',(.26,.35,.094),.26,grain=.28)
 white=mat('Slip decoration',(.87,.76,.53),.28)
 tan=mat('Raw ochre fire clay',(.64,.33,.133),.64,grain=.41)
def cart():
 cube('Dock cart beveled iron', (0,0,.22),(2.05,1.7,.18),black,.10)
 cube('Oak tray', (0,0,.38),(1.97,1.57,.27),oak,.09)
 for side in (-1,1):
  for y in (-.62,.62):
   cube('Axle peg',(side*1.03,y,.17),(.18,.18,.17),bronze,.026)
  for x in (-.75,.75):
   w=ring('Wheel', (0,0,0),[(0,-.08),(.18,-.08),(.22,-.04),(.22,.04),(.18,.08),(0,.08)],black)
   w.rotation_euler.x=pi/2;w.location=(x,side*.78,.17)
 for x in (-.89,.89):
  for y in (-.68,.68):sphere('Pin slipped bronze',(x,y,.51),(.047,.047,.025),bronze)
 for x in (-.60,-.35,.33,.55):
  tube('Oak edge scratch',[(x,-.795,.35),(x+.061,-.796,.349),(x+.16,-.795,.342)],.006,bronze)
 cube('Clay bedding', (0,0,.53),(1.63,1.28,.10),tan,.045)
def asset(i):
 init();cart()
 z=.59
 if i==0:
  pf=[(0,0),(.34,0),(.42,.10),(.49,.38),(.46,.60),(.33,.79),(.19,.92),(.19,1.04),(.26,1.07),(.27,1.13),(.15,1.13),(.13,1.03),(.14,.89),(.26,.75),(.35,.59),(.37,.39),(.32,.14),(0,.14)]
  ring('River bottle',(0,0,z),pf,jade)
  for r,b in [(.422,.63),(.407,.71),(.37,.79)]:
   tube('Brushstroke waves',[(r*cos(a*2*pi/120),r*sin(a*2*pi/120),b+z+.030*sin(a*2*pi/30)) for a in range(121)],.011,white)
 elif i==1:
  ring('Oxide bowl',(0,0,z),[(0,0),(.31,0),(.37,.06),(.48,.16),(.65,.33),(.70,.61),(.67,.65),(.62,.63),(.57,.42),(.36,.20),(.15,.13),(0,.13)],plum)
  for q in range(12):
   a=q*pi/6;tube('Interior finger brushed slip',[(rad*cos(a+u*.16),rad*sin(a+u*.16),z+h+.012) for u,(rad,h) in enumerate([(.29,.169),(.36,.215),(.46,.31),(.54,.4),(.59,.515)])],.012,white)
 elif i==2:
  cube('Incense tile',(0,0,z+.13),(1.19,.90,.24),moss,.13,rot=-.06)
  for j in range(4):
   tube('Inlaid waterline',[(x,-.27+j*.17+.035*sin(x*7+j*.8),z+.25) for x in [(-.49+k*.033) for k in range(31)]],.012,cream)
  sphere('Incense cup',(0,.13,z+.31),(.13,.13,.062),cream)
  tube('Unlit incense',[(0,.13,z+.347),(.14,.19,z+.62),(.23,.21,z+.86)],.018,oak)
 else:
  ring('Cobalt cup',(0,0,z),[(0,0),(.33,0),(.39,.08),(.47,.82),(.48,.89),(.44,.91),(.41,.86),(.37,.16),(.27,.10),(0,.10)],lapis)
  for j in range(22):
   a=j*2*pi/22
   tube('Thrown cobalt grooves',[(r*cos(a),r*sin(a),z+k) for r,k in [(.401,.19),(.426,.38),(.452,.59),(.469,.77)]],.010,white)
  tube('Cobalt cup handle',[(.39+.29*sin(a*pi/20),0,z+.42+.25*cos(a*pi/20)) for a in range(21)],.065,lapis)
 sc=shot((0,0,.82),(2.5,-8,5.15),2.45,(320,290));sc.render.filepath=f'{out}/cart-{i}.png';bpy.ops.render.render(write_still=True)
if mode != 'queue': raise SystemExit('Use the queue render target')
for idx in range(4):asset(idx)
