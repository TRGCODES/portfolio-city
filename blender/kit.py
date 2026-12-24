# Modelling helpers on top of Blender's bmesh. Y is up, so output matches three.js.
import bpy, bmesh, math, numpy as np
from mathutils import Matrix, Vector
P = { # name: colour, roughness, metalness, glow
 'porc':('#efe8e6',.42,0,0),'white':('#f8f5ea',.34,0,0),'cream':('#dcd4d2',.55,0,0),'plum':('#75688f',.5,0,0),'red':('#f0553a',.34,.05,0),'redd':('#b83c2e',.45,.05,0),
 'gold':('#f0b042',.28,.9,0),'brass':('#b98a35',.4,.85,0),'steel':('#8c98b4',.38,.75,0),'dsteel':('#566182',.42,.7,0),'alu':('#cdd2de',.3,.85,0),
 'graph':('#262d47',.5,.25,0),'dark':('#151a2c',.6,.2,0),'rub':('#1a1c1c',.88,0,0),'green':('#2b72a8',.5,0,0),'dgreen':('#1e4f80',.5,.05,0),'chip':('#20273f',.55,.05,0),
 'glass':('#5b80b0',.08,.7,0),'wlit':('#ffc98a',.3,.1,1.5),'wdim':('#3a4c78',.14,.5,0),'lamp':('#ffd79a',.4,0,2.2),'rled':('#ff4a2c',.4,0,2),'gled':('#3fe6ff',.4,0,2),'scr':('#7fe4f2',.3,0,1.3),'scr2':('#ffb765',.3,0,1.3),
 'conc':('#c9c6d2',.85,0,0),'concd':('#8c8aa0',.88,0,0),'yard':('#6d7594',.8,.05,0),'line':('#ffc24d',.7,0,0),'wood':('#b98a5a',.7,0,0),'leaf':('#2f9c86',.85,0,0),'leaf2':('#58bd98',.85,0,0),'crate':('#c98f4a',.7,0,0),'crateb':('#4a7fc0',.6,0,0),'blue':('#3b62b4',.4,.1,0),
 'nsign':('#ffffff',.4,0,.45),'vgreen':('#76b900',.36,.1,0),'vglow':('#86d400',.4,0,1.7),'vblack':('#141715',.42,.3,0),'clay':('#d97757',.55,0,.4),'clayd':('#c4623f',.6,0,.3),'ivory':('#f1ece0',.5,0,.26)}
def srgb(h): return np.array([int(h[i:i+2],16)/255 for i in (1,3,5)])
_cache={}
def _finish(bm, ang=.75):
    bmesh.ops.triangulate(bm, faces=bm.faces[:]); bm.normal_update(); pos=[];nor=[]; c=math.cos(ang)
    for f in bm.faces:
        for v in f.verts:
            n=Vector((0,0,0))
            for g in v.link_faces:
                if g.normal.dot(f.normal)>c: n+=g.normal*g.calc_area()
            n=n.normalized() if n.length>1e-9 else f.normal
            pos.append(v.co[:]);nor.append(n[:])
    bm.free(); return np.array(pos,np.float32),np.array(nor,np.float32)
def _bevel(bm, edges, r, seg): bmesh.ops.bevel(bm, geom=edges, offset=r, segments=seg, profile=.5, affect='EDGES', clamp_overlap=True)
def g_box(w,h,d,r,seg,cut):
    k=('b',round(w,3),round(h,3),round(d,3),round(r,3),seg,cut)
    if k in _cache: return _cache[k]
    bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.scale(bm,vec=(w,h,d),verts=bm.verts[:])
    if cut:
        for ax,L in enumerate((w,h,d)):
            n=int(L/cut)
            for i in range(1,min(n,14)+1): 
                pt=[0,0,0]; pt[ax]=-L/2+L*i/(min(n,14)+1); no=[0,0,0]; no[ax]=1
                bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=pt,plane_no=no)
    if r: bm.normal_update(); _bevel(bm,[e for e in bm.edges if len(e.link_faces)==2 and e.link_faces[0].normal.dot(e.link_faces[1].normal)<.5],min(r,.45*min(w,h,d)),seg)
    _cache[k]=_finish(bm); return _cache[k]
def g_cyl(r1,r2,h,n,r,seg):
    k=('c',round(r1,3),round(r2,3),round(h,3),n,round(r,3),seg)
    if k in _cache: return _cache[k]
    bm=bmesh.new(); bmesh.ops.create_cone(bm,cap_ends=True,segments=n,radius1=r1,radius2=max(r2,1e-3),depth=h); bmesh.ops.rotate(bm,cent=(0,0,0),matrix=Matrix.Rotation(-math.pi/2,3,'X'),verts=bm.verts[:])
    if r: bm.normal_update(); _bevel(bm,[e for e in bm.edges if any(len(f.verts)>4 for f in e.link_faces)],r,seg)
    _cache[k]=_finish(bm); return _cache[k]
def g_lathe(prof,n):
    k=('l',tuple(prof),n)
    if k in _cache: return _cache[k]
    bm=bmesh.new(); rings=[]
    for x,y in prof: rings.append([bm.verts.new((x*math.cos(a*2*math.pi/n),y,x*math.sin(a*2*math.pi/n))) for a in range(n)] if x>1e-4 else [bm.verts.new((0,y,0))])
    for A,B in zip(rings,rings[1:]):
        for i in range(n):
            j=(i+1)%n; vs=[A[i%len(A)],B[i%len(B)],B[j%len(B)],A[j%len(A)]]; u=[]
            for v in vs:
                if v not in u:u.append(v)
            if len(u)>2: bm.faces.new(u)
    _cache[k]=_finish(bm,.7); return _cache[k]
def g_poly(pts,d,r,seg):
    k=('p',tuple(pts),d,r,seg)
    if k in _cache: return _cache[k]
    bm=bmesh.new(); f=bm.faces.new([bm.verts.new((x,y,-d/2)) for x,y in pts]); bm.normal_update()
    if f.normal.z>0: f.normal_flip()
    e=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,vec=(0,0,d),verts=[v for v in e['geom'] if isinstance(v,bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]); bm.normal_update()
    if r:_bevel(bm,[e for e in bm.edges if len(e.link_faces)==2 and e.link_faces[0].normal.dot(e.link_faces[1].normal)<.85],r,seg)
    _cache[k]=_finish(bm); return _cache[k]
def g_tube(path,r,n):
    path=[Vector(p) for p in path]; bm=bmesh.new(); rings=[]
    for i,p in enumerate(path):
        t=(path[min(i+1,len(path)-1)]-path[max(i-1,0)]).normalized(); u=(t.cross(Vector((0,1,0)) if abs(t.y)<.9 else Vector((1,0,0))) if i==0 else u-t*u.dot(t)).normalized(); w=t.cross(u); rings.append([bm.verts.new(p+(u*math.cos(a)+w*math.sin(a))*r) for a in [k*2*math.pi/n for k in range(n)]])
    for A,B in zip(rings,rings[1:]):
        for i in range(n): bm.faces.new([A[i],A[(i+1)%n],B[(i+1)%n],B[i]])
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm,faces=bm.faces[:]); return _finish(bm,.9)
def g_boolbox(w,h,d,r,cuts): # real boolean cut-outs: cuts = (x,y,z,w,h,d)
    k=('B',w,h,d,r,tuple(cuts))
    if k in _cache: return _cache[k]
    def ob(w,h,d,r,loc,seg):
        bm=bmesh.new(); bmesh.ops.create_cube(bm,size=1); bmesh.ops.scale(bm,vec=(w,h,d),verts=bm.verts[:]); _bevel(bm,bm.edges[:],r,seg); bmesh.ops.translate(bm,vec=loc,verts=bm.verts[:]); me=bpy.data.meshes.new('m'); bm.to_mesh(me); bm.free(); o=bpy.data.objects.new('o',me); bpy.context.scene.collection.objects.link(o); return o
    a=ob(w,h,d,r,(0,0,0),3)
    for c in cuts:
        b=ob(*c[3:],min(c[3:])*.2,c[:3],2); m=a.modifiers.new('b','BOOLEAN'); m.object=b; m.operation='DIFFERENCE'; m.solver='EXACT'
    dg=bpy.context.evaluated_depsgraph_get(); bm=bmesh.new(); bm.from_mesh(a.evaluated_get(dg).to_mesh()); _cache[k]=_finish(bm,.6)
    for o in list(bpy.context.scene.collection.objects): bpy.data.objects.remove(o)
    return _cache[k]
class Part:
    def __init__(s): s.p=[];s.n=[];s.c=[];s.q=[];s.st=[np.eye(4)]
    def at(s,x=0,y=0,z=0,ry=0,rx=0,rz=0,k=1): # context manager for nested placement
        M=np.array(Matrix.Translation((x,y,z))@Matrix.Rotation(ry,4,'Y')@Matrix.Rotation(rx,4,'X')@Matrix.Rotation(rz,4,'Z')@Matrix.Scale(k,4)); part=s
        class C:
            def __enter__(_): part.st.append(part.st[-1]@M)
            def __exit__(_,*a): part.st.pop()
        return C()
    def put(s,geo,m,x=0,y=0,z=0,ry=0,rx=0,rz=0,col=None):
        M=s.st[-1]@np.array(Matrix.Translation((x,y,z))@Matrix.Rotation(ry,4,'Y')@Matrix.Rotation(rx,4,'X')@Matrix.Rotation(rz,4,'Z')); p,n=geo; R=M[:3,:3]; nn=n@R.T; nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9
        s.p.append(p@R.T+M[:3,3]); s.n.append(nn); h,ro,me,em=P[m]; s.c.append(np.tile(srgb(col or h),(len(p),1))); s.q.append(np.tile([ro,me,em/3,1. if m=='red' else 0.],(len(p),1)))
    # y is the bottom of the part
    def box(s,w,h,d,m,x=0,y=0,z=0,r=.05,seg=1,cut=2.4,**k): s.put(g_box(w,h,d,r,seg,cut),m,x,y+h/2,z,**k)
    def cyl(s,r,h,m,x=0,y=0,z=0,r2=None,n=20,b=.03,seg=1,**k): s.put(g_cyl(r,r if r2 is None else r2,h,n,b,seg),m,x,y+h/2,z,**k)
    def cbox(s,w,h,d,m,x=0,y=0,z=0,r=.05,seg=2,**k): s.put(g_box(w,h,d,r,seg,0),m,x,y,z,**k)
    def ccyl(s,r,h,m,x=0,y=0,z=0,r2=None,n=20,b=.03,seg=1,**k): s.put(g_cyl(r,r if r2 is None else r2,h,n,b,seg),m,x,y,z,**k)
    def lathe(s,prof,m,x=0,y=0,z=0,n=28,**k): s.put(g_lathe(tuple(prof),n),m,x,y,z,**k)
    def poly(s,pts,d,m,x=0,y=0,z=0,r=.05,seg=1,**k): s.put(g_poly(tuple(pts),d,r,seg),m,x,y,z,**k)
    def tube(s,path,r,m,n=8): s.put(g_tube(path,r,n),m)
    def cut(s,w,h,d,m,cuts,x=0,y=0,z=0,r=.1,**k): s.put(g_boolbox(w,h,d,r,tuple(cuts)),m,x,y,z,**k)
    def done(s): return [np.concatenate(a).astype(np.float32) for a in (s.p,s.n,s.c,s.q)]
