# python3 export.py : builds everything, bakes ambient occlusion with Embree, writes public/city.kit and public/img/ao.webp
import time; t0=time.time()
exec(open('city.py').read())
from embreex import rtcore_scene as rs, mesh_construction as mc
rg=np.random.default_rng(3)
def scene(tris): s=rs.EmbreeScene(); mc.TriangleMesh(s,tris.astype(np.float32)); return s
K_=48; ii=np.arange(K_)+.5; _z=np.sqrt(1-ii/K_); _r=np.sqrt(ii/K_); _t=ii*2.399963
def hemi(n,k): # same well-spread directions everywhere: no noise, and it compresses well
    a=np.where(np.abs(n[:,1:2])<.9,[[0,1,0]],[[1,0,0]]); t=np.cross(a,n); t/=np.linalg.norm(t,axis=1,keepdims=True)+1e-9; b=np.cross(n,t)
    return (t[:,None]*(_r*np.cos(_t))[None,:,None]+b[:,None]*(_r*np.sin(_t))[None,:,None]+n[:,None]*_z[None,:,None]).reshape(-1,3)
def ao(sc,p,n,k=48,D=2.2,eps=.012):
    k=K_
    out=np.zeros(len(p),np.float32); buried=np.zeros(len(p),bool)
    for i in range(0,len(p),60000):
        P_,N_=p[i:i+60000],n[i:i+60000]; o=np.repeat(P_+N_*eps,k,0).astype(np.float32); d=sc.run(o,hemi(N_,k).astype(np.float32),query='DISTANCE').reshape(-1,k); d=np.minimum(d,1e7); hit=d<1e6; out[i:i+60000]=1-np.where(hit,np.exp(-(d/D)**1.3),0).mean(1); buried[i:i+60000]=(hit&(d<.6)).mean(1)>.985
    return out,buried
def pack(p,n,c,q,a,groups):
    lin=np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4); v=np.concatenate([np.round(p*200),np.round(n*127),np.round(np.sqrt(lin)*255),np.round(a[:,None]*31)*8,np.round(q[:,:3]*255),q[:,3:]*255],1).astype(np.int32); parts=[]
    for name,ix in groups:
        if not len(ix): continue
        u,inv=np.unique(v[ix],axis=0,return_inverse=True); inv=inv.reshape(-1)
        # order vertices by first use, so the file compresses and draws well
        first=np.full(len(u),1<<30); np.minimum.at(first,inv,np.arange(len(inv))); order=np.argsort(first); rank=np.empty_like(order); rank[order]=np.arange(len(u)); parts.append((name,u[order],rank[inv]))
    return parts
S=W.done(); print('static',len(S[0])//3,round(time.time()-t0)); g=70
gp=np.array([[-g,0,-g],[-g,0,g],[g,0,g],[-g,0,-g],[g,0,g],[g,0,-g]],np.float32); gp=np.concatenate([gp]+[gp*[32/70,1,32/70]+[c,0,6] for c in(-110,110)]).astype(np.float32)
occ=[S[0],gp]
for T_,L in zip(T,place_t):
    for x,z,s,r in L: a=r*H; R_=np.array([[math.cos(a),0,math.sin(a)],[0,1,0],[-math.sin(a),0,math.cos(a)]]); occ.append((T_[0]*s)@R_.T+[x,0,z])
allt=np.concatenate(occ).reshape(-1,3,3); sc=scene(allt)
key,inv=np.unique(np.concatenate([np.round(S[0]*200),np.round(S[1]*40)],1),axis=0,return_inverse=True); inv=inv.reshape(-1); A,Bu=ao(sc,(key[:,:3]/200).astype(np.float32),(key[:,3:]/np.maximum(np.linalg.norm(key[:,3:],axis=1,keepdims=True),1e-6)).astype(np.float32)); A=A[inv];Bu=Bu[inv]
tb=Bu.reshape(-1,3).all(1); cen=S[0].reshape(-1,3,3).mean(1); ny=S[1].reshape(-1,3,3).mean(1)[:,1]; tb|=(ny<-.9)&(S[0].reshape(-1,3,3)[:,:,1].max(1)<.35); area=np.linalg.norm(np.cross(S[0].reshape(-1,3,3)[:,1]-S[0].reshape(-1,3,3)[:,0],S[0].reshape(-1,3,3)[:,2]-S[0].reshape(-1,3,3)[:,0]),axis=1); tb|=area<1e-7
_,cb=ao(sc,cen.astype(np.float32),S[1].reshape(-1,3,3)[:,0]); tb=(tb&cb)|((ny<-.9)&(S[0].reshape(-1,3,3)[:,:,1].max(1)<.35))|(area<1e-7)
print('hidden faces removed',tb.sum(),'ao',round(time.time()-t0)); keep=~tb; gx=np.clip(((cen[:,0]+70)/28).astype(int),0,4); gz=np.clip(((cen[:,2]+70)/28).astype(int),0,4); ck=np.where(np.abs(cen[:,0])<78.6,gx*5+gz,25+(cen[:,0]<0)*4+(np.abs(cen[:,0])>110)*2+(cen[:,2]>6))
idx=np.arange(len(S[0])).reshape(-1,3); parts=pack(*S,A,[('s%d'%k,idx[keep&(ck==k)].reshape(-1)) for k in range(33)])
def single(name,d,D,ground=False):
    tr=d[0].reshape(-1,3,3); sc=scene(np.concatenate([tr,gp.reshape(-1,3,3)]) if ground else tr); a,b=ao(sc,d[0],d[1],32,D); k=~(b.reshape(-1,3).all(1)&ao(sc,tr.mean(1),d[1].reshape(-1,3,3)[:,0],32,D)[1]); return pack(*d,a,[(name,np.arange(len(d[0])).reshape(-1,3)[k].reshape(-1))])
for i,t in enumerate(T): parts+=single('t%d'%i,t,2.0,True)
for n,r in robots().items(): parts+=single(n,r.done(),.5)
head=[];body=[];off=0
def lohi(x): x=x.astype(np.int64)&0xffffffff; return b''.join(((x>>(8*b))&255).astype(np.uint8).tobytes() for b in range(3))
zz=lambda x:np.where(x>=0,2*x,-2*x-1)
for name,v,i in parts: # every column on its own, stored as differences
    raw=b''.join(lohi(zz(np.diff(v[:,c],prepend=0))) for c in range(3))+b''.join((np.diff(v[:,c],prepend=0)&255).astype(np.uint8).tobytes() for c in range(3,14))+lohi(zz(np.diff(i,prepend=0)))
    head.append([name,len(v),len(i),off]); body.append(raw); off+=len(raw)
META['parts']=head; h=json.dumps(META,separators=(',',':')).encode(); h+=b' '*(-len(h)%4); blob=struct.pack('<I',len(h))+h+b''.join(body); z=gzip.compress(blob,9); open('../public/city.kit','wb').write(z)
print('tris',sum(p[2] for p in head)//3,'verts',sum(p[1] for p in head),'raw MB',len(blob)/1e6,'gz MB',len(z)/1e6,round(time.time()-t0))
# ground occlusion map
from PIL import Image,ImageFilter
sc=scene(np.concatenate(occ[:1]+occ[2:]).reshape(-1,3,3))
def bake(cx,cz,h,N,f): c=(np.arange(N)+.5)/N*2*h-h; X,Z=np.meshgrid(c,c); p=np.stack([X.ravel()+cx,np.full(N*N,.0),Z.ravel()+cz],1).astype(np.float32); a,_=ao(sc,p,np.tile([[0,1,0]],(N*N,1)).astype(np.float32)); Image.fromarray((np.clip(a,0,1).reshape(N,N)**1.15*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)).save('../public/img/'+f,quality=82)
bake(0,0,70,1024,'ao.webp'); bake(110,6,32,512,'ao_e.webp'); bake(-110,6,32,512,'ao_w.webp'); print('ground',round(time.time()-t0))
