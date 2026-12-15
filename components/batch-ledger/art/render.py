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
def tile():
 init()
 cube('Folded paper backing',(0,.03,.01),(3.60,2.70,.09),oak,.075,rot=-.045)
 cube('Untrimmed terracotta inlay',(0,0,.126),(3.49,2.42,.28),tan,.10,rot=.015)
 cube('Marsh celadon skin',(0,0,.279),(3.35,2.28,.08),jade,.104,rot=.015)
 def rbox(w,h,r,z,ma,nm):
  path=[]
  for i,(x,y) in enumerate([(w/2-r,h/2-r),(-w/2+r,h/2-r),(-w/2+r,-h/2+r),(w/2-r,-h/2+r)]):
   for q in range(12):
    a=(i*90+90*q/11)*pi/180
    path.append((x+r*cos(a),y+r*sin(a),z))
  path.append(path[0]);tube(nm,path,.010,ma)
 for w,h,ra in [(3.06,2.00,.14),(2.93,1.87,.13)]:rbox(w,h,ra,.328,cream,'Carved slip border')
 for x in (-1.30,1.30):
  for y in (-.77,.77):
   for a in range(6):
    q=a*pi/3
    pts=[(x+(.06+.048*cos(k*pi/12))*cos(q)-.018*sin(k*pi/12)*sin(q),y+(.06+.048*cos(k*pi/12))*sin(q)+.018*sin(k*pi/12)*cos(q),.333) for k in range(25)]
    tube('Maker leaf',pts,.007,white)
 for i in range(18):
  x=rnd(-1.12,1.12);y=rnd(.68,.89) if i%2 else rnd(-.89,-.68)
  if abs(x)<.22:continue
  sphere('Horsetail punched speck',(x,y,.327),(.009,.009,.009),bronze)
 sc=shot((0,0,.13),(0,0,7),3.81,(580,410))
 sc.camera.rotation_euler=(0,0,0);sc.render.filepath=f'{out}/plaque.png';bpy.ops.render.render(write_still=True)
def lever():
 init()
 cube('Padded arm',(0,.24,.39),(.56,2.6,.23),black,.11)
 cube('Embossing bed',(0,-.15,.2),(2.2,1.12,.22),bronze,.14)
 cube('Rubber die',(0,-.20,.13),(2.04,.96,.13),black,.11)
 ring('Lathe-turned maple handle',(0,-.15,0),[(0,.33),(.29,.33),(.30,.40),(.18,.50),(.19,.64),(.29,.74),(.33,.86),(.31,.98),(.20,1.07),(0,1.08)],oak)
 for y in (-.57,.27):
  for x in (-.93,.93):sphere('Brass die pin',(x,y,.32),(.045,.045,.033),cream)
 sc=shot((0,0,.58),(0,-6,8),3.3,(360,290));sc.render.filepath=f'{out}/stamp.png';bpy.ops.render.render(write_still=True)
if mode != 'ledger': raise SystemExit('Use the ledger render target')
tile();lever()
