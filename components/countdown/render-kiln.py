import bpy, math, sys, os, random, json
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector
from math import sin,cos,pi
b=bpy
b.ops.object.select_all(action='SELECT');b.ops.object.delete(use_global=False)
sc=b.context.scene
sc.render.engine='CYCLES';sc.cycles.samples=14;sc.cycles.use_denoising=False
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
import random
rnd=random.Random(766)
sc.render.resolution_x=880;sc.render.resolution_y=584;sc.render.resolution_percentage=88
sc.cycles.samples=13
def r(a,b):return rnd.uniform(a,b)
def emit(name,color,level):
 m=b.data.materials.new(name);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1);p.inputs['Emission Color'].default_value=(*color,1);p.inputs['Emission Strength'].default_value=level
 return m,p.inputs['Emission Strength']
def mesh(name,verts,faces,m,bev=.012):
 me=b.data.meshes.new(name);me.from_pydata(verts,[],faces);me.update();o=b.data.objects.new(name,me);sc.collection.objects.link(o);return anod(o,m,bev)
def extrude(name,points,front,back,m,bev=.012):
 n=len(points);v=[(x,y,z) for y in (front,back) for x,z in points]
 f=[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
 return mesh(name,v,f,m,bev)
def shape(lo,hi,s=-.18,z=1.54,N=28):
 return [(s-lo,.46),(s+lo,.46)]+[(s+lo*cos(pi*j/N),z+hi*sin(pi*j/N)) for j in range(N+1)]
def brickarc(name,center,r0,r1,a,b,front,back,m):
 x,z=center
 points=[(x+rad*cos(t),z+rad*sin(t)) for rad,t in [(r0,a),(r1,a),(r1,b),(r0,b)]]
 return extrude(name,points,front,back,m,.025)
brickmat=[mat('Hand-cut firebrick '+str(i),(r(.36,.56),r(.126,.222),r(.073,.121)),.02,.79) for i in range(13)]
for m in brickmat:
 n=m.node_tree.nodes;l=m.node_tree.links;surface=n.get('Principled BSDF')
 link=surface.inputs['Base Color'].links[0];prev=link.from_socket;l.remove(link)
 tc=n.new('ShaderNodeTexCoord')
 grime=n.new('ShaderNodeTexNoise');grime.inputs['Scale'].default_value=12;grime.inputs['Detail'].default_value=4
 l.new(tc.outputs['Object'],grime.inputs['Vector'])
 ramp=n.new('ShaderNodeValToRGB'); ramp.color_ramp.elements[0].position=.27; ramp.color_ramp.elements[0].color=(.13,.082,.061,1)
 ramp.color_ramp.elements[1].position=.65;ramp.color_ramp.elements[1].color=(.98,.91,.81,1)
 l.new(grime.outputs['Fac'],ramp.inputs[0])
 mult=n.new('ShaderNodeMixRGB');mult.blend_type='MULTIPLY';mult.inputs[0].default_value=.72
 l.new(prev,mult.inputs[1]);l.new(ramp.outputs[0],mult.inputs[2]);l.new(mult.outputs[0],surface.inputs['Base Color'])
mortar=mat('Deep lime mortar',(.26,.195,.146),.0,.92)
ash=mat('Wood ash',(.50,.42,.32),.0,.90)
floor=mat('Ochre paper cyclorama',(.19,.108,.062),.01,.78)
wood=mat('Charred timber bed',(.114,.071,.049),.08,.76)
wwood=mat('Oiled beech',(.36,.19,.088),.06,.47)
soot=mat('Sooty firebox',(.055,.045,.031),0,.88)
iron=mat('Blued unpolished cast iron',(.075,.087,.080),.54,.39)
rust=mat('Burnished rusty edge',(.33,.16,.077),.48,.62)
dull=mat('Bone slip',(.81,.70,.49),.04,.56)
green=mat('Fired deep celadon',(.105,.40,.28),.07,.23,'glaze')
slip=mat('Warm porcelain inlay',(.95,.82,.54),.12,.31)
leaf=mat('Incised celadon jade',(.053,.163,.089),.15,.28)
kiln_hot,heat=emit('Firebox glow',(.83,.12,.019),0)
spark,spark_heat=emit('Pin bright ceramic embers',(1,.31,.045),2)
coal,coal_heat=emit('Ember tips',(1,.24,.037),0)
paint=mat('Ink black',(.06,.041,.033),.03,.57)
# A workshop diorama: round studio base, soot footprints, cast rails and a brick kiln.
cube('Limestone seamless',(0,0,-.12),(100,100,.19),floor,.05)
cyl('Rounded slab',0,0,.04,3.19,.18,wood,.08)
cyl('Stone hearth',0,0,.145,3.07,.16,ash,.07)
cube('Inlaid sheet hearth',(-.22,-.04,.25),(4.37,3.43,.16),iron,.13)
cube('Cast ash box',(-.18,.46,.43),(3.64,2.28,.31),soot,.10)
cx=-.19;spring=1.51;outer=1.77;inner=1.08;F=-.66;B=1.42
for a in [-1,1]:
 for j in range(4):
  z=.56+j*.235
  for d in range(5):
   cube('Pillar brick', (cx+a*(1.42+r(-.015,.015)),F+d*.49+.225,z),(.66+r(-.022,.02),.46,.215),rnd.choice(brickmat),.034)
# Stack the vaulted shell in staggered rows, with enough internal shadow to see the door.
for band in range(5):
 fy=F+.46*band
 for i in range(15):
  d=pi/15;a=i*d+.012+(band%2)*.006;bb=(i+1)*d-.012
  brickarc('Arch firebrick',(cx,spring),inner+(r(-.015,.015)),outer+r(-.015,.02),a,bb,fy,fy+.445,rnd.choice(brickmat))
extrude('Dark vault back',shape(1.10,1.11,cx,spring),1.38,1.55,soot,.02)
extrude('Soot-dark inner refractory',shape(1.035,1.045,cx,spring),1.34,1.36,soot,.015)
for j in range(6):
 for i in range(6 if j<4 else (5 if j==4 else 3)):
  x=cx+(i-(5 if j<4 else (4 if j==4 else 2))/2)*.32
  cube('Inner refractory tile',(x,1.31,.62+j*.294),(.30,.07,.273),rnd.choice(brickmat),.024)

for a in [-1,1]:
 cube('Rail channel', (cx+a*.52,-.67,.38),(.11,3.74,.075),brass,.023)
 cube('Worn dark rail', (cx+a*.52,-.67,.423),(.063,3.74,.038),iron,.008)
 for j in range(6):
  cyl('Rail fastening',cx+a*.60,-2.35+j*.57,.412,.039,.028,rust,.007)
# A worn chimney and the little metal plate the operator watches.
for j in range(7):
 z=2.81+j*.23
 for i in [-1,1]:
  cube('Chimney brick',(-1.02+i*.184,.68,z),(.35,.76,.207),rnd.choice(brickmat),.039)
cube('Smoke cap',(-1.02,.68,4.32),(.83,.91,.13),iron,.055)
cube('Chimney dark slot',(-1.02,.68,4.39),(.50,.57,.015),rubber,.045)
cube('Kiln maker plate',(.50,-.731,2.84),(.81,.105,.25),brass,.022)
def lettering(s,x,y,z,size,M):
 o=text(s,x,y,z,size,M);o.rotation_euler.x=pi/2;return o
lettering('NO.  03',.50,-.788,2.845,.15,paint)
# Individual steel bands, studs and a counterweighted hinged door.
door=pivot('Firebox door',cx-1.05,F-.09)
doorface=extrude('Layered iron oven door',shape(1.03,1.06,cx,spring),F-.16,F-.05,iron,.049);parent(doorface,door)
parent(extrude('Ochre gasket',shape(.94,.96,cx,spring),F-.178,F-.16,rust,.039),door)
parent(extrude('Raised door panel',shape(.87,.90,cx,spring),F-.203,F-.178,iron,.043),door)
for i in range(7):
 x=cx-.53+i*.18
 a=cube('Vent amber inlay',(x,F-.224,1.37),(.081,.032,.39+(.18*(1-abs(i-3)/3))),kiln_hot,.033);parent(a,door)
 for side in [-1,1]:
  a=cube('Vent dressed iron surround',(x+side*.048,F-.242,1.37),(.033,.075,.40+(.18*(1-abs(i-3)/3))),rust,.015);parent(a,door)
for zz in [1.00,1.77]:
 parent(cube('Wrought iron strap',(cx-.22,F-.26,zz),(1.53,.11,.076),iron,.023),door)
 for x in [-.90,-.64,-.39,.02,.29,.48]:
  parent(cyl('Door strap rivet',cx+x,F-.326,zz,.035,.038,brass,.009),door).rotation_euler.x=pi/2
for z in [.70,1.58]:
 cyl('Barrel hinge',cx-1.055,F-.11,z,.101,.29,rust,.024)
 cyl('Hinge pin',cx-1.055,F-.11,z+.154,.066,.055,brass,.014)
# Side latch is its own joint. The large porcelain enamel grip throws upward before the door moves.
latch=pivot('Cam lock pivot',cx+.70,F-.30)
latch.location.z=1.06
parent(latch,door)
arm=cube('Raised burnished cam lever',(cx+.91,F-.315,.99),(.49,.145,.10),brass,.03);parent(arm,latch)
grip=cube('Slip-cast latch grip',(cx+1.14,F-.342,.99),(.24,.20,.16),green,.045);parent(grip,latch)
m=cyl('Cam axle',cx+.70,F-.37,1.06,.105,.09,brass,.018);m.rotation_euler.x=pi/2;parent(m,latch)
cube('Fixed latch stop',(cx+1.18,F-.12,.99),(.19,.21,.25),iron,.036)
for x in (-.83,.58):
 o=cyl('Small enamel stud',cx+x,F-.259,1.98,.028,.042,slip,.008);o.rotation_euler.x=pi/2;parent(o,door)

# A firing tray on runners carries a handmade tile, not a done badge.
sled=pivot('Firing sled',cx,.49)
parent(cube('Kiln sled', (cx,.49,.47),(1.58,1.18,.13),iron,.11),sled)
parent(cube('Chamfered grog setters', (cx,.49,.58),(1.43,1.03,.105),dull,.08),sled)
parent(cube('Celadon tile foot', (cx,.49,.67),(1.28,.89,.13),dull,.10),sled)
parent(cube('Rippling celadon glaze', (cx,.49,.75),(1.29,.90,.07),green,.10),sled)
# Carved individual petals, slip inlay and tiny hand-combed ridges.
for rad in [.12,.295,.365]:
 pts=[(cx+rad*cos(k*2*pi/84),.49+rad*sin(k*2*pi/84),.791) for k in range(85)]
 parent(wire('Thin sgraffito border',pts,.009,slip),sled)
for i in range(8):
 a=i*pi/4;pts=[]
 for k in range(45):
  ang=k*2*pi/44
  u=.171+.125*cos(ang);v=.046*sin(ang)
  pts.append((cx+u*cos(a)-v*sin(a),.49+u*sin(a)+v*cos(a),.797))
 parent(wire('White slip petal',pts,.012,slip),sled)
 for h in range(3):
  u=.15+h*.039
  parent(wire('Incised petal vein',[(cx+u*cos(a),.49+u*sin(a),.799),(cx+(u+.045)*cos(a)-.024*sin(a),.49+(u+.045)*sin(a)+.024*cos(a),.799)],.005,leaf),sled)
for i in range(12):
 a=i*2*pi/12
 parent(cyl('Glaze perimeter dot',cx+.334*cos(a),.49+.334*sin(a),.796,.011,.006,slip,.002),sled)
# Fine fired particulate appears as the door releases and dies as the trolley settles.
sparks=[]
for i in range(18):
 o=cyl('Floating ember',0,0,0,r(.009,.020),.011,spark,.004); sparks.append((o,r(-.65,.78),r(.62,1.92),r(.32,1.0)))
for x,y,z,radial,dep,maa in [(2.06,.36,.38,.41,.22,wwood),(2.06,.36,.51,.39,.09,green),(2.06,.36,.57,.31,.09,dark)]:
 cyl('Glaze bowl',x,y,z,radial,dep,maa,.042)
lathe('Hand thrown cup',2.13,-.58,[(.14,.24),(.28,.29),(.36,.52),(.35,.65),(.31,.68),(.29,.49),(.19,.33),(.13,.31)],sea)
cube('Spare clay test tile',(1.96,-1.61,.35),(.73,.53,.11),dull,.075).rotation_euler.z=-.22
cube('Old glazed test tile',(2.23,-1.75,.43),(.54,.43,.09),green,.055).rotation_euler.z=.14
woodstack=[(1.87,1.13),(2.28,1.17),(1.96,1.44),(2.25,1.43)]
for i,(x,y) in enumerate(woodstack):
 o=cube('Split kindling',(x,y,.37+(i//2)*.10),(.63,.14,.11),wwood,.043);o.rotation_euler.z=.3-i*.22
for j in range(33):
 x=r(-2.78,2.73);y=r(-2.74,1.85)
 if x*x+y*y>8.4 or (abs(x+.19)<1.79 and -.74<y<1.76):continue
 o=cube('Loose hearth chip',(x,y,.25),(r(.024,.125),r(.026,.119),r(.012,.043)),rnd.choice(brickmat),.01);o.rotation_euler.z=r(-pi,pi)
for i in range(15):
 t=r(-.71,.68); yy=r(-.12,1.08)
 o=cube('Ember on firebox floor',(cx+t,yy,.495),(r(.04,.10),r(.04,.095),r(.023,.055)),coal,.016)
# Cinematography: raking softbox, cool back light, fire brightens only with countdown.
def light(name,xyz,power,size,color,target=(0,0,0),kind='AREA'):
 b.ops.object.light_add(type=kind,location=xyz);o=b.context.object;o.name=name;o.data.energy=power;o.data.color=color
 if kind=='AREA':o.data.shape='DISK';o.data.size=size
 else:o.data.shadow_soft_size=size
 o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
 return o
light('Workshop key',(-4.2,-5.3,7.6),1160,3.3,(1,.77,.55),(0,0,1.6))
light('Overhead cool window',(3.9,3.6,7.4),1080,4.0,(.68,.83,1),(0,0,1.2))
light('Soft straw bounce',(5,-3,2.8),105,3.7,(1,.70,.42))
hearth=light('Fire bounce',(cx,.50,1.35),0,.55,(1,.22,.035),kind='POINT')
vent=light('Faint reflection',(cx,-1.1,1.23),0,.35,(1,.23,.05),kind='POINT')
b.ops.object.camera_add(location=(5.6,-10,6.05));cam=b.context.object;sc.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=8.80
cam.rotation_euler=(Vector((.0,-.28,1.98))-cam.location).to_track_quat('-Z','Y').to_euler()
def smoother(x):
 x=max(0,min(1,x));return x*x*(3-2*x)
os.makedirs('plates',exist_ok=True)
def frame(i):
 if i<6:
  q=i/5;opening=0;run=0;out=0;lever=0
 else:
  out=(i-6)/16
  q=1-.69*smoother((out-.45)/.55)
  opening=smoother((out-.22)/.54)
  run=smoother((out-.51)/.49)
  lever=smoother(out/.19)
 # A spring-loaded release happens on the first beat; motion stays gated until then.
 door.rotation_euler.z=-math.radians(104)*opening
 latch.rotation_euler.y=-math.radians(58)*lever
 sled.location.y=.49-2.46*run
 if .86<out<1:
  sled.location.y-=.052*sin((out-.86)/.14*pi)*(1-run+.27)
 heat.default_value=.015+3.1*q*q;coal_heat.default_value=.03+2.7*q
 hearth.data.energy=196*q*q+86*q*opening
 vent.data.energy=54*q*q*(1-opening)
 for k,(o,dx,z,h) in enumerate(sparks):
  q0=(out-.31)*1.53+k*.012
  o.hide_render=not (.08<q0<.83 and .29<out<.87)
  o.location=(cx+dx+q0*.35*sin(k),-.96-q0*.67,z+q0*h)
  o.scale=(1,1,1.1+q0*.5)
 spark_heat.default_value=3
 sc.render.filepath=f'{os.getcwd()}/plates/{i:02}.png';b.ops.render.render(write_still=True)
args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else []
for i in ([int(a) for a in args] if args else range(23)):frame(i)
