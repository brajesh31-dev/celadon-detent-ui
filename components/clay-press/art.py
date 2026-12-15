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
sc.render.fps=15;sc.frame_start=1;sc.frame_end=86;sc.render.image_settings.file_format='PNG';sc.render.threads_mode='FIXED';sc.render.threads=2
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
from pathlib import Path
rnd=random.Random(41)
sc.render.resolution_x=700;sc.render.resolution_y=455;sc.render.resolution_percentage=100
sc.cycles.samples=9
sand=mat('Ochre stone backdrop',(.24,.15,.097),0,.9)
wood=mat('Black walnut',(.15,.076,.037),0,.65)
iv=mat('Slip edge',(.80,.76,.61),0,.49)
green=mat('Dipped green glaze',(.18,.37,.24),.03,.31,'glaze')
clay=mat('Red grogged clay',(.41,.19,.10),0,.78)
patina=mat('Old casting',(.059,.129,.101),.38,.48)
cream=mat('Cream inlay',(.92,.82,.55),.07,.33)
cube('Ground', (0,0,-.12),(200,200,.17),sand,.02)
cube('Black walnut handheld press base',(0,0,.14),(5.05,3.38,.33),wood,.15)
cube('Bronze cast platen',(0,-.01,.37),(4.34,2.44,.23),edge,.07)
for x in (-1.72,1.72):
 cyl('Cast foot column',x,.36,.53,.37,.18,patina,.03)
 cyl('Column',x,.36,1.84,.19,2.72,patina,.025)
 cyl('Rod collar',x,.36,1.13,.235,.15,brass,.02)
 cyl('Rod collar',x,.36,2.99,.235,.15,brass,.02)
 for y in (-.91,.97):cyl('Base slot fastening',x,y,.52,.084,.028,brass,.01)
 cube('Track guide',(x*.45,-.55,.532),(.09,2.27,.076),brass,.015)
cube('Bridge body',(0,.36,3.17),(4.14,.74,.32),patina,.10)
cube('Head cap',(0,.36,3.38),(.92,.84,.14),edge,.07)
cube('Stamped maker badge',(-1.09,-.028,3.17),(1.18,.07,.20),brass,.022)
maker=text('CELADON',-1.09,-.067,3.174,.14,rubber);maker.rotation_euler.x=pi/2
for x in [-1.76,1.76]:
 for y in [.12,.61]:cyl('Crown fastener',x,y,3.35,.08,.10,edge,.014)
rod=cyl('Bronze screw head',0,.33,3.55,.214,.40,brass,.024)
ram=pivot('Screw and ram')
parent(cyl('Screw rod',0,.33,2.48,.15,1.54,brass,.012),ram)
for i in range(14):
 zz=1.82+.105*i
 pts=[(.152*cos(j*.125),.33+.152*sin(j*.125),zz+.10*j/50) for j in range(51)]
 parent(wire('Screw flank',pts,.016,edge),ram)
parent(cube('Moulding shoe',(0,.26,1.68),(1.81,1.45,.19),patina,.054),ram)
parent(cube('Chamfered embossing die',(0,.26,1.536),(1.57,1.21,.115),brass,.04),ram)
wheel=pivot('Drop forged lever',0,.33);wheel.location.z=3.67
for a in (0,pi/2,pi,3*pi/2):
 parent(wire('Handwheel spoke',[(.11*cos(a),.33+.11*sin(a),3.67),(.67*cos(a),.33+.67*sin(a),3.67)],.047,brass),wheel)
pts=[(.75*cos(a*pi/60),.33+.75*sin(a*pi/60),3.67) for a in range(121)]
parent(wire('Scalloped handwheel',pts,.063,edge),wheel)
parent(cyl('Hub',0,.33,3.67,.18,.10,brass,.008),wheel)
blank=cube('Plastic grogged clay', (0,.26,.795),(1.44,1.09,.39),clay,.09)
sled=pivot('Sliding night blue tray')
tray=parent(cube('Waxed mould tray',(0,.25,.55),(1.79,1.45,.125),patina,.035),sled)
parent(cube('Tray pull',(0,-.54,.59),(.49,.19,.10),brass,.028),sled)
tile=parent(cube('Pressed celadon tablet',(0,.26,.67),(1.56,1.17,.145),green,.062),sled)
motif=[]
for q in range(8):
 a=q*pi/4;pts=[]
 for j in range(41):
  theta=j*2*pi/40;u=.168+.125*cos(theta);v=.050*sin(theta)
  pts.append((u*cos(a)-v*sin(a),.26+u*sin(a)+v*cos(a),.746))
 motif.append(parent(wire('Impressed slip petal',pts,.011,cream),sled))
for r in [.07,.332]:
 pts=[(r*cos(j*pi/45),.26+r*sin(j*pi/45),.744) for j in range(91)]
 motif.append(parent(wire('Pressed ring',pts,.01,cream),sled))
for x,y,a in [(-1.68,-.49,-.16),(-1.91,-.23,.13)]:
 o=cube('Finished reference shard',(x,y,.613),(.49,.43,.09),iv,.022);o.rotation_euler.z=a
for x,y in [(1.77,-.86),(1.56,-.87),(1.69,-.64)]:
 cyl('Raw clay offcut',x,y,.59,.10,.085,clay,.04)
for i in range(38):
 x=rnd.uniform(-2.3,2.3);y=rnd.uniform(-1.46,1.26)
 if abs(x)<.89:continue
 o=cube('Clay speck',(x,y,.55),(rnd.uniform(.013,.047),rnd.uniform(.011,.045),.013),clay,.005);o.rotation_euler.z=rnd.random()*pi
def light(name,xyz,power,size,color):
 b.ops.object.light_add(type='AREA',location=xyz);o=b.context.object;o.name=name;o.data.energy=power;o.data.color=color;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(Vector((0,0,1.5))-Vector(xyz)).to_track_quat('-Z','Y').to_euler()
light('Warm skylight',(-4,-6,7),880,4,(1,.83,.68))
light('Blue glazed edge',(4,3,6),770,3,(.66,.84,1))
light('Brass fill',(4,-2,3),85,2,(1,.72,.38))
b.ops.object.camera_add(location=(5.6,-10,6.45));cam=b.context.object;sc.camera=cam;cam.data.type='ORTHO';cam.data.ortho_scale=7.68
cam.rotation_euler=(Vector((0,-.23,1.67))-cam.location).to_track_quat('-Z','Y').to_euler()
sc.render.image_settings.file_format='PNG';dest=Path('/tmp/celadon-clay-render');dest.mkdir(exist_ok=True)
for n in range(15):
 if n<11:
  q=n/10; amount=.78*q;lift=0;slide=0;shown=False
 else:
  q=1;u=(n-10)/4; amount=.78*(1-min(1,u*2.45));slide=-1.44*max(0,(u-.24)/.76);shown=True
 ram.location.z=-amount;wheel.rotation_euler.z=-q*pi*1.15+(.15*(n-10) if shown else 0)
 blank.location.z=.618+.177*(1-.68*q);blank.scale=(1+.075*q,1+.075*q,1-.68*q);blank.hide_render=shown
 tile.hide_render=not shown
 for o in motif:o.hide_render=not shown
 sled.location.y=slide
 sc.render.filepath=str(dest/f'{n:02}.png');b.ops.render.render(write_still=True)
