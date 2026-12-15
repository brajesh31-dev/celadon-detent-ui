import bpy, math, sys, os, random, json
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector
from math import sin,cos,pi
b=bpy
b.ops.object.select_all(action='SELECT');b.ops.object.delete(use_global=False)
sc=b.context.scene
sc.render.engine='CYCLES';sc.cycles.samples=16;sc.cycles.use_denoising=False
sc.cycles.max_bounces=4;sc.cycles.diffuse_bounces=2;sc.cycles.glossy_bounces=2
sc.render.resolution_x=900;sc.render.resolution_y=520;sc.render.resolution_percentage=78
sc.render.fps=15;sc.frame_start=1;sc.frame_end=86;sc.render.image_settings.file_format='PNG';sc.render.threads_mode='FIXED';sc.render.threads=8
sc.view_settings.view_transform='AgX'
sc.world.color=(.12,.12,.12)
def mat(name,color,metal,rough,mode='grain'):
 m=b.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
 n=m.node_tree.nodes;l=m.node_tree.links; p=n.get('Principled BSDF'); p.inputs['Base Color'].default_value=(*color,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 tc=n.new('ShaderNodeTexCoord'); mar=n.new('ShaderNodeTexNoise');mar.inputs['Scale'].default_value=29 if mode=='glaze' else 100;mar.inputs['Detail'].default_value=3
 l.new(tc.outputs['Object'],mar.inputs[0]); ramp=n.new('ShaderNodeValToRGB')
 ramp.color_ramp.elements[0].position=.22;ramp.color_ramp.elements[0].color=(*(c*.50 for c in color),1);ramp.color_ramp.elements[1].position=.82;ramp.color_ramp.elements[1].color=(*(min(1,c*1.37) for c in color),1)
 l.new(mar.outputs['Fac'],ramp.inputs[0]);l.new(ramp.outputs[0],p.inputs['Base Color'])
 bu=n.new('ShaderNodeBump');bu.inputs['Strength'].default_value=.12 if mode=='glaze' else .20;bu.inputs['Distance'].default_value=.016 if mode=='glaze' else .005;l.new(mar.outputs['Fac'],bu.inputs['Height']);l.new(bu.outputs[0],p.inputs['Normal'])
 if mode=='glaze':
  p.inputs['Coat Weight'].default_value=.55;p.inputs['Coat Roughness'].default_value=.18
  v=n.new('ShaderNodeTexVoronoi');v.feature='DISTANCE_TO_EDGE';v.inputs['Scale'].default_value=22;l.new(tc.outputs['Object'],v.inputs['Vector'])
  crack=n.new('ShaderNodeValToRGB');crack.color_ramp.elements[0].position=.007;crack.color_ramp.elements[0].color=(.24,.25,.23,1);crack.color_ramp.elements[1].position=.021
  l.new(v.outputs[0],crack.inputs[0]);mix=n.new('ShaderNodeMixRGB');mix.blend_type='MULTIPLY';mix.inputs[0].default_value=.73;l.new(ramp.outputs[0],mix.inputs[1]);l.new(crack.outputs[0],mix.inputs[2]);l.new(mix.outputs[0],p.inputs['Base Color'])
 return m
sea=mat('Crackled pale sea-glass glaze',(.29,.46,.34),.05,.28,'glaze')
brass=mat('Brushed warm brass',(.60,.34,.13),.74,.29)
edge=mat('Oxidized brassy bronze',(.22,.14,.083),.62,.33)
dark=mat('Deep moss enamel',(.022,.062,.045),.28,.27)
ivory=mat('Porcelain lettering',(.82,.75,.50),.15,.35)
table=mat('Black cherry leather',(.054,.026,.033),0,.65)
rubber=mat('Carbon inlay',(.011,.019,.015),.08,.5)
vermilion=mat('Orange lacquer',(.78,.115,.028),.17,.31)
def anod(o,m,w=0):
 o.data.materials.append(m)
 if w:
  mod=o.modifiers.new('Machined edges','BEVEL');mod.width=w;mod.segments=3
  o.modifiers.new('Balanced normals','WEIGHTED_NORMAL')
 return o
def cube(name,loc,dims,m,w=.035):
 b.ops.mesh.primitive_cube_add(size=1,location=loc);o=b.context.object;o.name=name;o.dimensions=dims;b.ops.object.transform_apply(location=False,rotation=False,scale=True);return anod(o,m,w)
def cyl(name,x,y,z,r,depth,m,w=.03):
 b.ops.mesh.primitive_cylinder_add(vertices=112,radius=r,depth=depth,location=(x,y,z))
 o=b.context.object;o.name=name
 for f in o.data.polygons:f.use_smooth=len(f.vertices)==4
 return anod(o,m,w)
def lathe(name,x,y,profile,m):
 v=[];f=[];N=128
 for r,z in profile:
  for j in range(N):
   a=j*2*pi/N;v.append((r*cos(a),r*sin(a),z))
 for i in range(len(profile)):
  k=(i+1)%len(profile)
  for j in range(N):
   n=(j+1)%N;f.append((i*N+j,i*N+n,k*N+n,k*N+j))
 me=b.data.meshes.new(name);me.from_pydata(v,[],f);me.update();o=b.data.objects.new(name,me);sc.collection.objects.link(o);o.location=(x,y,0)
 for p in me.polygons:p.use_smooth=True
 return anod(o,m)
def text(s,x,y,z,sz,m):
 c=b.data.curves.new('Engraved '+s,'FONT');c.body=s;c.align_x='CENTER';c.align_y='CENTER';c.size=sz;c.extrude=0.0006
 o=b.data.objects.new(s,c);sc.collection.objects.link(o);o.location=(x,y,z);return anod(o,m)
def wire(name,points,r,m):
 c=b.data.curves.new(name,'CURVE');c.dimensions='3D';c.resolution_u=1;c.bevel_depth=r;c.bevel_resolution=3
 s=c.splines.new('POLY');s.points.add(len(points)-1)
 for q,p in zip(s.points,points):q.co=(*p,1)
 o=b.data.objects.new(name,c);sc.collection.objects.link(o);return anod(o,m)
def pivot(name,x=0,y=0):
 o=b.data.objects.new(name,None);sc.collection.objects.link(o);o.location=(x,y,0);return o
def parent(o,p):
 b.context.view_layer.update()
 mx=o.matrix_world.copy();o.parent=p;o.matrix_world=mx;return o
def arcxy(r,a,z,cx=0,cy=0):return (cx+r*cos(a),cy+r*sin(a),z)
X=-.32
cube('Burgundy workshop ground',(0,0,-.15),(200,200,.25),table,.04)
cube('Base shoe',(0.18,0,.10),(4.45,3.12,.23),edge,.16)
cube('Cased moss enamel',(0.18,0,.25),(4.42,3.08,.26),dark,.14)
cube('Brass lip',(0.18,0,.39),(4.35,3.00,.09),brass,.13)
cube('Top enamel deck',(0.18,0,.435),(4.29,2.95,.085),dark,.125)
for x in [-1.81,2.15]:
 for y in [-1.23,1.23]:
  cyl('Screw bezel',x,y,.493,.081,.04,brass,.007)
  cube('Screw slot',(x,y,.517),(.083,.013,.005),rubber,.001).rotation_euler.z=.4+x*.15
lathe('Bronze ring footing',X,0,[(1.12,.43),(1.42,.43),(1.46,.49),(1.43,.57),(1.34,.65),(1.12,.65)],edge)
lathe('Scale band',X,0,[(1.118,.56),(1.40,.56),(1.38,.61),(1.34,.63),(1.12,.63)],brass)
lathe('Black gasket',X,0,[(1.08,.48),(1.15,.48),(1.15,.62),(1.12,.66),(1.08,.66)],rubber)
for j in range(31):
 a=math.radians(216-j*8.4)
 p=arcxy(1.283,a,.635,X)
 o=cube('Engraved minute tick',p,(.115 if j%5==0 else .063,.013,.004),dark,.001);o.rotation_euler.z=a
 if j%5==0:
  xx,yy,zz=arcxy(1.38,a,.604,X)
  text(str(j*2),xx,yy,zz,.095,ivory)
knob=pivot('Turning ceramic rim',X,0)
def atop(o):return parent(o,knob)
atop(lathe('Brazed detent gear',X,0,[(.81,.61),(1.09,.61),(1.13,.65),(1.12,.72),(.84,.74)],edge))
for j in range(36):
 a=2*pi*j/36
 o=cube('Bronze detent tooth',arcxy(1.128,a,.677,X),(.132,.105,.089),brass,.019);o.rotation_euler.z=a;atop(o)
atop(lathe('Wheel glaze',X,0,[(.58,.71),(1.03,.71),(1.10,.77),(1.09,.86),(1.00,.94),(.94,.962),(.69,.979),(.60,.957),(.575,.913)],sea))
for j in range(38):
 a=2*pi*j/38
 o=cube('Dark groove on rim',arcxy(1.046,a,.871,X),(.092,.018,.013),dark,.006);o.rotation_euler.z=a;atop(o)
atop(lathe('Porcelain trim',X,0,[(.55,.825),(.61,.825),(.615,.9),(.605,.953),(.588,.958),(.55,.934)],brass))
cyl('Fixed face',X,0,.865,.573,.124,rubber,.035)
cyl('Fixed readout dish',X,0,.936,.488,.045,dark,.009)
accent=cube('Deep orange index',(X-.9,-.48,.970),(.23,.078,.024),vermilion,.031);accent.rotation_euler.z=.49;atop(accent)
text('MIN',X,-.21,.970,.096,ivory)
nums=[text(str(i).zfill(2),X,.10,.970,.36,ivory) for i in range(5,61)]
# Horizontal ratchet, bare mechanism and red safety flag.
for y in [-.32,.31]:
 cube('Pawl retaining rails',(1.61,y,.59),(1.08,.096,.14),edge,.039)
 cube('Retaining edge',(1.61,y,.663),(1.03,.029,.021),brass,.01)
cube('Pawl bed',(1.60,0,.525),(1.05,.59,.08),rubber,.035)
ram=pivot('Traveling pawl')
parent(cube('Pawl shoe',(1.14,0,.656),(.55,.24,.127),brass,.048),ram)
parent(cube('Index tooth',(0.97,0,.651),(.33,.135,.098),edge,.04),ram)
for j in range(3):parent(cube('Shoe grip',(1.16+j*.07,0,.727),(.017,.16,.019),edge,.007),ram)
spring=wire('Visible coil',[(1.36+.67*i/160,.091*cos(2*pi*7*i/160),.659+.091*sin(2*pi*7*i/160)) for i in range(161)],.018,brass)
cube('Latch end stop',(2.005,0,.644),(.115,.39,.20),brass,.037)
flag=cube('Lock witness',(1.60,.49,.522),(.34,.105,.022),vermilion,.016)
text('DETENT',1.61,.83,.487,.135,ivory);text('WORKSHOP   01',1.61,-.82,.487,.096,ivory)
def lamp(name,xyz,power,size,color,target=(0,0,0)):
 b.ops.object.light_add(type='AREA',location=xyz);o=b.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=color;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
lamp('Large warm softbox',(-3.8,-4,6.8),760,4.4,(1,.81,.63))
lamp('Cool glazed reflection',(-1,3.8,3.2),680,3.1,(.63,.9,1))
lamp('Red copper rim',(5.2,1.1,2.7),415,2.3,(1,.62,.39))
lamp('High fill',(2,-5,4),125,3,(.9,.84,1))
b.ops.object.camera_add(location=(3.7,-5.6,7.75));cam=b.context.object;sc.camera=cam;cam.data.type='ORTHO'
def ez(x):x=max(0,min(x,1));return x*x*(3-2*x)
def state(t):
 travel=ez((t-.56)/1.86);reset=ez((t-5.15)/.49);hit=max(0,t-2.48)
 pulse=0 if t<2.48 else math.exp(-14*hit)*sin(hit*57)
 seat=ez((t-2.41)/.38)
 val=(10+27.4*travel-2.4*seat+pulse*2)*(1-reset)+10*reset
 return val,travel,seat,reset,pulse
def update(fr):
 t=(fr-1)/15;val,tr,s,r,p=(fr,1,0,0,0) if loaded else (fr,0,1,0,0)
 active=int(loaded)
 knob.rotation_euler.z=-math.radians((val-10)*4.2)
 ram.location.x=.20*active+.058*abs(sin((val-10)*pi/2.5))*active-.060*s*(1-r)+.04*p
 spring.scale.x=1-ram.location.x/.67;spring.location.x=1.36*(1-spring.scale.x)+ram.location.x
 flag.location.y=.49+.10*s*(1-r);flag.location.z=.522+.028*s*(1-r)
 for i,ob in enumerate(nums):ob.hide_render=i!=max(0,min(55,round(val)-5))
 push=.73
 cam.location=(3.7-2.0*push,-5.6+1.15*push,7.9-.8*push)
 cam.data.ortho_scale=7.68-1.00*push
 target=Vector((.02+.27*push,.02,.44))
 cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
loaded='load' in args
frames=list(range(5,61,5))
output='detents-load' if loaded else 'detents'
os.makedirs(output,exist_ok=True)
track={}
for fr in frames:
 update(fr)
 b.context.view_layer.update()
 val,*_=state((fr-1)/15)
 a=math.radians(211-(val-10)*4.2)
 pts=[arcxy(1.08,a,1.00,X), (1.12,0,.75)]
 track[fr]=[tuple(world_to_camera_view(sc,cam,Vector(p))) for p in pts]
 with open('detent-track.json','w') as f: json.dump(track,f)
 sc.render.filepath=f'{os.getcwd()}/{output}/{fr:03}.png';b.ops.render.render(write_still=True)
