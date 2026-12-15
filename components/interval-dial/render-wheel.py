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
import random
rnd=random.Random(20034)
sc.render.resolution_x=820;sc.render.resolution_y=492;sc.render.resolution_percentage=84
sc.cycles.samples=12;sc.render.threads=2
timber=mat('Stained workshop bench',(.29,.153,.066),.06,.53)
linen=mat('Warm workshop backdrop',(.25,.20,.132),0,.78)
terracotta=mat('Moist terracotta',(.47,.181,.077),.02,.48)
buff=mat('Bone slip',(.83,.62,.38),.02,.59)
brz=mat('Brushed wheel alloy',(.38,.20,.069),.60,.37)
moss=mat('Dripping deep green paint',(.067,.22,.157),.16,.48)
darkiron=mat('Blackened steel',(.085,.080,.055),.47,.55)
slip=mat('Wet watered slip',(.69,.34,.15),.04,.32)
cube('Ochre paper cyclorama',(0,0,-.13),(100,100,.2),linen,0)
cube('Workbench surface',(0,0,.04),(5.95,3.95,.23),timber,.11)
for i in range(6):
 y=-1.68+.65*i
 cube('Workbench board',(0,y,.171),(5.84,.628,.122),timber,.044)
 for x in [-2.72,2.72]:
  cyl('Workbench bolt',x,y,.245,.051,.022,brz,.006)
x=-.61
cyl('Wheel drive body',x,.02,.37,1.26,.33,moss,.09)
cyl('Wet splash pan',x,.02,.58,1.36,.16,moss,.08)
lathe('Raised splash rim',x,.02,[(1.17,.61),(1.35,.61),(1.39,.68),(1.37,.78),(1.31,.82),(1.24,.78),(1.18,.72)],moss)
cyl('Footed wheel shaft',x,.02,.69,.52,.24,darkiron,.06)
cyl('Wheel head',x,.02,.82,1.105,.125,brz,.035)
cyl('Pressed wet bat',x,.02,.89,1.052,.048,terracotta,.019)
for rad in [.72,.81,.96,1.03]:
 wire('Slip groove',[(x+rad*cos(j*2*pi/143),.02+rad*sin(j*2*pi/143),.921) for j in range(144)],.008,slip)
for i in range(24):
 theta=i*2*pi/24
 o=cube('Tachometer index',arcxy(1.08,theta,.895,x,.02),(.044,.015,.013),buff,.004);o.rotation_euler.z=theta
for x0,y in [(1.54,.53),(2.25,-.02),(1.83,-.89)]:
 lathe('Glazed slip cup',x0,y,[(.16,.25),(.27,.25),(.33,.39),(.35,.57),(.33,.63),(.30,.63),(.29,.47),(.23,.31),(.16,.30)],sea)
 cyl('Slip in cup',x0,y,.53,.285,.012,slip,.009)
for i in range(4):
 xx=1.45+.28*i
 c=cube('Handcrafted bamboo loop tool',(xx,-1.43,.281),(.53,.072,.06),timber,.026);c.rotation_euler.z=-.47+i*.19
 wire('Loop tip',[(xx+.26+.085*cos(j*2*pi/28),-1.43+.052*sin(j*2*pi/28),.285) for j in range(29)],.009,brz)
for i in range(60):
 xx=rnd.uniform(-2.70,2.70);yy=rnd.uniform(-1.70,1.75)
 if (xx-x)**2+(yy-.02)**2>2.00:
  cyl('Scattered slip',xx,yy,.235,rnd.uniform(.009,.038),.013,slip,.004)
bgplate=cube('Bench maker plaque',(1.66,1.26,.29),(1.48,.43,.08),darkiron,.038)
text('WHEEL  •  02',1.66,1.26,.338,.14,buff)
def light(xyz,power,size,color,to=(0,0,.6)):
 b.ops.object.light_add(type='AREA',location=xyz);o=b.context.object;o.data.energy=power;o.data.size=size;o.data.color=color;o.data.shape='DISK';o.rotation_euler=(Vector(to)-o.location).to_track_quat('-Z','Y').to_euler()
light((-3,-5,6.8),960,3.5,(1,.74,.54))
light((2,3,6.5),1250,4.2,(.67,.87,1))
light((4,-1,2.7),110,3,(1,.65,.43))
b.ops.object.camera_add(location=(5.0,-9.0,5.1));cam=b.context.object;sc.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=7.40
cam.rotation_euler=(Vector((0,-.06,.91))-cam.location).to_track_quat('-Z','Y').to_euler()
pointer=pivot('Brass wheel notch',x,.02)
m=cube('Brass notch',(x-.98,-.06,.937),(.14,.08,.041),brz,.018);parent(m,pointer)
os.makedirs('assets/wheel',exist_ok=True)
for i in range(12):
 q=i/11
 # A slug opens into a vessel; outer and inner radii are staged on the real dial stops.
 lo=.70-.25*q; mid=.72-.18*q; lip=.68-.29*q; h=.25+.97*q
 z=.924
 p=[(.002,z),(lo,z),(lo+.055,z+h*.13),(mid+.036,z+h*.42),(mid,z+h*.63),(lip,z+h*.89),(lip*.97,z+h),(lip*.83,z+h),(lip*.81,z+h*.84),(mid*.72,z+h*.47),(.11,z+h*.21),(.002,z+h*.20)]
 clay=lathe('Wheel-thrown clay form',x,.02,p,terracotta)
 rings=[]
 for j in range(1,7):
  f=j/9; rad=lo*(1-f)+lip*f+.06*sin(pi*f)
  if i>0 and j<5:
   rings.append(wire('Finger slip line',[(x+rad*cos(a*2*pi/80),.02+rad*sin(a*2*pi/80),z+h*f) for a in range(81)],.005,slip))
 pointer.rotation_euler.z=-(i/11)*math.radians(240)
 sc.render.filepath=f'{os.getcwd()}/assets/wheel/dial-{(i+1)*5:02}.png';b.ops.render.render(write_still=True)
 for o in [clay]+rings:b.data.objects.remove(o,do_unlink=True)
