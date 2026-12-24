import sys, json, gzip, struct, random, math; sys.path.insert(0,'.')
from robots import *
rnd=random.Random(11); W=Part(); META={'workers':[],'arms':[],'dogs':[],'belts':[],'signs':[],'solids':[],'towers':{},'lamps':[]}
PL=json.load(open('places.json')); place={p['id']:p for p in PL}
def solid(x,z,w,d): META['solids'].append([round(x,2),round(z,2),round(w/2,2),round(d/2,2)])
def sign(t,x,y,z,w,h,ry=0,rx=0,style='dark'):
    x,y,z=(W.st[-1]@np.array([x,y,z,1]))[:3]; META['signs'].append([t,round(x,3),round(y,3),round(z,3),w,h,round(ry,4),round(rx,4),style])
def worker(x,z,ry,act,y=0,**k): META['workers'].append(dict(x=x,z=z,y=y,ry=ry,act=act,**k))
def arm(x,z,ry,act,y=.7,k=1): META['arms'].append(dict(x=x,z=z,y=y,ry=ry,act=act,k=k))
# ---------- reusable pieces ----------
def plinth(w,d,h=.5,m='graph'): W.box(w,h,d,m,r=.1,seg=2); W.box(w-.5,.06,d-.5,'conc',y=h-.02,r=.02); [W.box(w+.02,.05,.06,'gold',y=h*.55,z=q*(d/2-.0),r=0,cut=0) for q in(-1,1)]
def plinth_round(R,h=.5): W.cyl(R,h,'graph',n=48,b=.09,seg=2); W.cyl(R-.3,.06,'conc',y=h-.02,n=48); W.lathe(((R+.01,h*.5),(R+.04,h*.55),(R+.01,h*.62)),'gold',n=48)
def rail(x0,z0,x1,z1,y,h=.55,m='alu'):
    L=math.hypot(x1-x0,z1-z0); a=math.atan2(x1-x0,z1-z0); n=max(1,int(L/1.1))
    for i in range(n+1): W.cyl(.03,h,m,x=x0+(x1-x0)*i/n,y=y,z=z0+(z1-z0)*i/n,n=6,b=0)
    for q in(1,.55): W.cbox(.045,.045,L,m,x=(x0+x1)/2,y=y+h*q,z=(z0+z1)/2,ry=a,r=0,seg=1)
def railbox(x,z,w,d,y,gap=None):
    a,b,c,e=x-w/2,x+w/2,z-d/2,z+d/2; rail(a,c,b,c,y); rail(a,c,a,e,y); rail(b,c,b,e,y); rail(a,e,b,e,y)
def ac(x,y,z,k=1,ry=0):
    with W.at(x,y,z,ry,k=k): W.box(1.3,.7,1,'alu',y=.08,r=.05); W.cyl(.36,.06,'dark',y=.76,n=22,b=0); W.lathe(((.36,.78),(.42,.86),(.36,.88)),'steel',n=22); [W.cbox(.7,.02,.05,'steel',y=.85,ry=a,r=0,seg=1) for a in(0,1.05,2.1)]; [W.cbox(1.0,.035,.03,'dsteel',y=.22+i*.1,z=.51,r=0,seg=1) for i in range(5)]; [W.box(.1,.1,1,'graph',x=s*.5,r=0,cut=0) for s in(-1,1)]
def vent(x,y,z): W.cyl(.16,.5,'alu',x=x,y=y,z=z,n=14); W.lathe(((0,.62),(.26,.55),(.26,.5),(.1,.5)),'alu',x=x,y=y,z=z,n=16)
def solar(x,y,z,ry=0,n=3):
    with W.at(x,y,z,ry):
        for i in range(n): W.cbox(1.1,.05,.75,'blue',x=i*1.2,y=.4,rx=.45,r=.01,seg=1); W.cbox(1.14,.03,.79,'alu',x=i*1.2,y=.385,rx=.45,r=0,seg=1); W.cyl(.03,.4,'dsteel',x=i*1.2,n=6,b=0)
def window(x,y,z,w,h,ry=0,lit=None,frame='dsteel',mull=1):
    lit=rnd.random()<.4 if lit is None else lit
    with W.at(x,y,z,ry):
        W.cbox(w+.16,h+.16,.12,frame,r=.03,seg=1); W.cbox(w,h,.15,'wlit' if lit else 'glass',r=0,seg=1); [W.cbox(.05,h,.19,frame,x=-w/2+w*(i+1)/(mull+1),r=0,seg=1) for i in range(mull)]; W.box(w+.3,.06,.26,'cream',y=-h/2-.15,z=.06,r=.015)
def row(x0,x1,y,z,n,w,h,ry=0,**k):
    for i in range(n):
        t=(i+.5)/n; u=x0+(x1-x0)*t
        with W.at(ry=ry): window(u,y,z,w,h,**k)
def seams(w,h,x,y,z,nx,ny,ry=0):
    with W.at(x,y,z,ry):
        for i in range(1,nx): W.cbox(.035,h,.03,'concd',x=-w/2+w*i/nx,y=h/2,r=0,seg=1)
        for i in range(1,ny): W.cbox(w,.035,.03,'concd',y=h*i/ny,r=0,seg=1)
def door(x,y,z,w,h,ry=0,m='steel'):
    with W.at(x,y,z,ry): W.box(w+.3,h+.15,.14,'dsteel',r=.03); W.box(w,h,.2,m,r=.02); W.cbox(.06,h*.9,.24,'dark',y=h/2,r=0,seg=1); W.box(w*.8,h*.35,.23,'glass',y=h*.5,r=.02); W.box(w+.8,.08,.7,'graph',y=h+.18,z=.3,r=.02)
def shutterdoor(x,y,z,w,h,m='gold'):
    W.box(w+.36,h+.2,.2,'dsteel',x=x,y=y,z=z,r=.03)
    for i in range(int(h/.24)): W.cbox(w,.19,.14,m,x=x,y=y+.13+i*.24,z=z+.09,r=.05,seg=1)
def lampwall(x,y,z): W.box(.3,.14,.24,'graph',x=x,y=y,z=z,r=.02); W.box(.24,.04,.18,'lamp',x=x,y=y-.03,z=z,r=0,cut=0)
def crate(x,z,k=.8,y=0,m='crate',ry=0):
    with W.at(x,y,z,ry): W.box(k,k,k,m,r=.03); [W.cbox(k+.03,.08,k+.03,'wood' if m=='crate' else 'dsteel',y=k*q,r=.01,seg=1) for q in(.1,.9)]
def loose(k,x,z,y=0,ry=0): a,b,c=(W.st[-1]@np.array([x,y,z,1]))[:3]; META.setdefault('props',[]).append([k,round(a,2),round(c,2),round(b,2),round(ry,2)])
def barrel(x,z,m='blue',y=0):
    if y==0: return loose('barrel',x,z)
    W.lathe(((0,0),(.3,0),(.33,.05),(.31,.28),(.34,.31),(.31,.34),(.31,.6),(.34,.63),(.31,.66),(.33,.92),(.3,.96),(0,.93)),m,x=x,y=y,z=z,n=20)
def cone(x,z): loose('cone',x,z)
def tree(x,z,k=1):
    with W.at(x,0,z,rnd.random()*6,k=k):
        W.box(1.5,.45,1.5,'cream',r=.08,seg=2); W.box(1.2,.05,1.2,'wood',y=.43,r=0,cut=0); W.tube([(0,.4,0),(.05,1,.03),(-.04,1.6,0)],.09,'wood',7)
        for i in range(5):
            a=i*1.26; r=.5 if i else 0; X,Y,Z=math.cos(a)*r,1.75+(i%2)*.35+(0 if i else .6),math.sin(a)*r; s=.62-.05*(i%3); W.lathe(tuple((s*math.sin(t)*(1+.09*math.sin(5*t+i)),-s*math.cos(t)) for t in [math.pi*j/6 for j in range(7)]),'leaf' if i%2 else 'leaf2',x=X,y=Y,z=Z,n=9)
def bench_electronics(x,z,ry=0,y=0):
    with W.at(x,y,z,ry):
        W.box(3.2,.09,1.3,'white',y=1.15,r=.03); W.box(3.3,.05,.12,'gold',y=1.13,z=.64,r=0,cut=0); [W.box(.1,1.15,.1,'dsteel',x=sx*1.45,z=sz*.5,r=.015,cut=0) for sx in(-1,1) for sz in(-1,1)]; W.box(.8,.8,1.1,'graph',x=1.0,y=.3,r=.04); [W.cbox(.72,.2,.04,'steel',x=1.0,y=.46+i*.25,z=.57,r=.02,seg=1) for i in range(3)]
        W.box(3.2,.06,.3,'dsteel',y=2.3,z=-.5,r=.01); [W.box(.06,1.1,.06,'dsteel',x=sx*1.5,y=1.22,z=-.55,r=0,cut=0) for sx in(-1,1)]; W.box(2.8,.04,.12,'lamp',y=2.27,z=-.4,r=0,cut=0)
        for sx,s in((-.75,'scr'),(.2,'scr2')): W.cyl(.2,.04,'graph',x=sx,y=1.24,z=-.25,n=16); W.box(.06,.4,.06,'graph',x=sx,y=1.26,z=-.28,r=0,cut=0); W.cbox(.86,.54,.06,'dark',x=sx,y=1.78,z=-.24,r=.02,rx=-.08); W.cbox(.78,.46,.075,s,x=sx,y=1.78,z=-.235,r=0,seg=1,rx=-.08)
        W.box(.55,.36,.36,'cream',x=1.1,y=1.24,z=-.2,r=.04); W.cbox(.28,.2,.03,'scr',x=1.02,y=1.44,z=-.01,r=0,seg=1); W.box(.7,.03,.45,'green',x=-.3,y=1.24,z=.25,r=.01); [W.box(.12,.05,.12,'chip',x=-.55+i*.2,y=1.27,z=.2+(i%2)*.12,r=.01,cut=0) for i in range(4)]; W.tube([(.75,1.24,.2),(.75,1.7,.1),(.45,1.9,.2)],.025,'red',6); W.lathe(((0,0),(.16,.02),(.05,.14),(0,.15)),'red',x=.45,y=1.78,z=.22,n=14)
def rack(x,z,ry=0,y=0):
    with W.at(x,y,z,ry):
        W.box(1.1,2.9,1.2,'graph',r=.05,seg=2); W.box(.92,2.6,.06,'dark',y=.15,z=.6,r=.01)
        for i in range(9): W.box(.86,.22,.06,'chip' if i%3 else 'dsteel',y=.2+i*.28,z=.63,r=.015,cut=0); [W.cbox(.05,.05,.03,rnd.choice(['gled','gled','lamp','scr']),x=.12+j*.09,y=.31+i*.28,z=.67,r=0,seg=1) for j in range(3)]; W.cbox(.3,.1,.02,'steel',x=-.22,y=.31+i*.28,z=.67,r=0,seg=1)
def printer(x,z,ry=0,y=0):
    with W.at(x,y,z,ry):
        W.box(1.5,.3,1.5,'graph',r=.05,seg=2); [W.box(.1,1.6,.1,'alu',x=a*.65,y=.3,z=b*.65,r=.015,cut=0) for a in(-1,1) for b in(-1,1)]; W.box(1.5,.16,1.5,'red',y=1.86,r=.05,seg=2); W.box(1.1,.06,1.1,'dsteel',y=.44,r=.01); W.cbox(1.3,.07,.08,'steel',y=1.15,r=0,seg=1); W.box(.24,.3,.24,'dark',y=1.02,r=.03); W.cyl(.03,.12,'gold',y=.92,r2=.05,n=8,b=0); W.cyl(.26,rnd.uniform(.3,.45),rnd.choice(['red','gold','white']),y=.5,n=18,b=.03); W.cbox(.4,.2,.05,'scr',y=.17,z=.76,r=.01,seg=1); W.ccyl(.3,.16,rnd.choice(['red','gold','green']),y=1.5,z=-.85,rx=H,n=20)
def conveyor(x,z,L,ry=0,y=0):
    with W.at(x,y,z,ry):
        for s in(-1,1): W.box(L,.22,.1,'steel',y=.86,z=s*.55,r=.02); W.box(L,.05,.14,'gold',y=1.08,z=s*.55,r=0,cut=0); [W.box(.12,.9,.12,'dsteel',x=-L/2+.4+i*(L-.8)/max(1,int(L/2)),z=s*.5,r=.015,cut=0) for i in range(int(L/2)+1)]
        W.box(L,.1,.98,'rub',y=.93,r=.02); [W.ccyl(.07,1,'alu',x=-L/2+.15+i*.42,y=.9,rx=H,n=10,b=0) for i in range(int(L/.42))]; W.box(.5,.4,.3,'red',x=L/2-.5,y=.4,z=.75,r=.04)
def fence(x0,z0,x1,z1):
    L=math.hypot(x1-x0,z1-z0);a=math.atan2(x1-x0,z1-z0);n=max(1,round(L/2.2))
    for i in range(n+1): W.box(.1,2,.1,'line',x=x0+(x1-x0)*i/n,z=z0+(z1-z0)*i/n,r=.02,cut=0)
    for i in range(n):
        t=(i+.5)/n; X,Z=x0+(x1-x0)*t,z0+(z1-z0)*t; [W.cbox(.04,.04,L/n,'dsteel',x=X,y=yy,z=Z,ry=a,r=0,seg=1) for yy in(.3,.75,1.2,1.65,1.95)]
def yard(cx,cz,w=12,d=16):
    with W.at(cx,0,cz): W.box(w,.16,d,'yard',r=.06,cut=2); [W.box(.16,.03,d-1,'line',x=s*(w/2-.5),y=.15,r=0,cut=0) for s in(-1,1)]; [W.box(w-1,.03,.16,'line',y=.15,z=s*(d/2-.5),r=0,cut=0) for s in(-1,1)]
def mast(x,z,h=9):
    with W.at(x,0,z):
        W.box(1,.3,1,'conc',r=.05)
        for a in(-1,1):
            for b in(-1,1): W.tube([(a*.35,.3,b*.35),(a*.1,h,b*.1)],.05,'white',6)
        for i in range(7): k=.35-.25*i/7; y=.8+i*h/7.6; W.tube([(-k,y,-k),(k,y,-k),(k,y,k),(-k,y,k),(-k,y,-k)],.03,'red' if i%2 else 'white',5)
        W.cbox(.25,.25,.25,'rled',y=h+.15,r=.05)
# ---------- project buildings ----------
def B(id):
    p=place[id]; solid(p['x'],p['z'],p['w'],p['d']); return W.at(p['x'],0,p['z'])
with B('arrow'):
    plinth(15,12); W.box(13,4.2,9,'porc',y=.5,z=-.8,r=.14,seg=2); W.box(13.2,.7,9.2,'red',y=3.5,z=-.8,r=.06); W.box(13.3,.12,9.3,'white',y=4.62,z=-.8,r=.03); seams(13,3,0,.5,3.72,6,2)
    W.box(5.6,5.6,6,'white',x=-3.3,y=4.7,z=-1.6,r=.14,seg=2); W.box(5.8,.5,6.2,'red',x=-3.3,y=9.3,z=-1.6,r=.06); W.box(6,.12,6.4,'graph',x=-3.3,y=9.8,z=-1.6,r=.03); railbox(-3.3,-1.6,5.6,6,9.9)
    for q in(5.9,7.9): row(-6,-.6,q,1.42,4,.95,1.25,lit=None)
    for q in(5.9,7.9):
        for i in range(4): window(-6.12,q,-3.9+i*1.5,.95,1.25,ry=-H)
    shutterdoor(3.2,.5,3.72,4.2,2.6,'steel'); W.box(4.6,.1,.5,'line',x=3.2,y=.51,z=4.3,r=0,cut=0); door(-1.4,.5,3.72,1.3,2); [lampwall(x,3.2,3.9) for x in(-5.6,-.2,6.1)]
    W.cyl(2.9,.3,'graph',x=3.4,y=4.75,z=-.9,n=40,b=.06,seg=2); W.lathe(((2.35,.32),(2.5,.33),(2.5,.31)),'line',x=3.4,y=4.75,z=-.9,n=40); [W.box(.3,.03,1.7,'white',x=3.4+s*.6,y=5.05,z=-.9,r=0,cut=0) for s in(-1,1)]; W.box(1.2,.03,.3,'white',x=3.4,y=5.05,z=-.9,r=0,cut=0); [W.cbox(.14,.08,.14,'gled',x=3.4+2.7*math.cos(a),y=5.08,z=-.9+2.7*math.sin(a),r=.02,seg=1) for a in [i*.785 for i in range(8)]]
    ac(-5,9.9,-3.4,.8); vent(-1.4,9.9,-3.4); ac(5.6,4.7,-4.2,.9); W.cyl(.3,1.0,'dsteel',x=-3.3,y=9.9,z=-1.6,n=18); sign('ARROW Lite',-4.4,2.9,3.86,3.6,.72); [cone(6.8,3.2+i*.7-.9) for i in range(3)]; barrel(-7,4.6,'red',.5); barrel(-6.3,5.1,'blue',.5)
with B('gestro'):
    plinth(15,12); W.box(11,4,6.8,'porc',y=.5,z=-1,r=.16,seg=3); W.box(11.3,.45,7.1,'gold',y=4.3,z=-1,r=.07,seg=2); W.box(10.6,.2,6.4,'graph',y=4.7,z=-1,r=.04); row(-5.2,-1.6,2.6,2.44,3,.85,1.7); row(1.6,5.2,2.6,2.44,3,.85,1.7); door(0,.5,2.42,1.7,2.1); sign('GESTRO',0,3.75,2.5,3.6,.62)
    for x in(-5.4,-3.4,-1.1,1.2,3.4): W.cyl(.98,.34,'dsteel',x=x,y=4.4 if x>-5 else 2.4,z=-1 if x>-5 else .2,n=28,b=.06)
    W.box(2,2.4,3,'porc',x=-6.1,y=.5,z=.2,r=.14,seg=2); ac(4.9,4.9,-3.2,.7); [lampwall(x,3.3,2.55) for x in(-5.3,5.3)]; W.tube([(5.6,.5,-3),(5.9,2,-3),(5.7,4.4,-3)],.12,'gold'); solar(-1.6,4.9,-3.7)
    for i in range(3): W.box(1.6-i*.0,.16,.5,'conc',y=.34-i*.16+.0,z=3.2+i*.5+2.2 if i else 5.2,r=.02)
with B('net'):
    plinth_round(7.4)
    for i in range(9):
        a=i/9*2*math.pi
        with W.at(math.sin(a)*3.6,.5,math.cos(a)*3.6,a):
            W.box(1.7,5.4,3,'porc',r=.12,seg=2); W.box(1.74,.22,2.6,'gled',y=3.9,r=.02); W.box(1.76,.3,3.06,'graph',y=.1,r=.03); [W.cbox(1.2,.07,.05,'dark',y=.9+j*.22,z=1.51,r=0,seg=1) for j in range(11)]; [W.cbox(.08,.08,.05,'gled' if j%3 else 'lamp',x=-.6,y=.9+j*.22,z=1.53,r=0,seg=1) for j in range(11)]; W.box(1.3,.25,2.3,'dsteel',y=5.4,r=.05)
    W.cyl(2.5,8,'steel',y=.5,r2=2.1,n=36,b=.08); [W.lathe(((2.2+.35*(1-j/5),0),(2.42+.35*(1-j/5),.08),(2.2+.35*(1-j/5),.16)),'graph',y=6+j*.5,n=36) for j in range(5)]; W.cyl(2.9,.5,'gold',y=8.4,n=36,b=.1,seg=2); W.cyl(2.5,.12,'graph',y=8.9,n=36); [W.tube([(math.cos(a)*1.2,8.9,math.sin(a)*1.2),(0,11.6,0)],.05,'alu',6) for a in(0,1.57,3.14,4.71)]; W.cyl(.06,2,'red',y=11,n=8,b=0); W.cbox(.2,.2,.2,'rled',y=13.1,r=.04); ac(1.2,9,-1,.6)
    sign('NetSentinel',0,1.5,7.3,5.4,.9); W.box(5.8,1.1,.2,'graph',y=.95,z=7.16,r=.04)
with B('omni'):
    plinth(16,12); W.box(14,4,7.4,'porc',y=.5,z=-1.6,r=.12,seg=2); seams(14,4,0,.5,2.12,7,2)
    for i in range(4): W.poly(((0,0),(3.46,0),(0,2.3)),7.3,'green' if i%2 else 'dgreen',x=-7+i*3.5,y=4.5,z=-1.6,r=.05); W.cbox(.08,1.9,6.6,'wlit' if i%2 else 'glass',x=-7.03+i*3.5,y=5.55,z=-1.6,r=0,seg=1); [W.cbox(.12,2.1,.07,'white',x=-7.05+i*3.5,y=5.55,z=-4.8+j*1.6,r=0,seg=1) for j in range(5)]
    for i in range(3): shutterdoor(-4.4+i*4.4,.5,2.14,2.6,2.4,'gold'); W.box(2.9,.12,1.1,'red',x=-4.4+i*4.4,y=3.3,z=2.6,r=.03); [W.tube([(-4.4+i*4.4+s*1.3,3.38,3.05),(-4.4+i*4.4+s*1.3,3.9,2.15)],.03,'dsteel',5) for s in(-1,1)]; W.box(2.4,.35,.3,'rub',x=-4.4+i*4.4,y=.5,z=2.4,r=.05)
    sign('OmniStock',0,4.12,2.26,3.8,.62); conveyor(0,4.1,14.6,0,.36); META['belts'].append([place['omni']['x'],place['omni']['z']+4.1,14.6,0,1.42]); crate(7,.6,.9,.5); crate(7.1,-.4,.8,.5,'crateb',.2); crate(6.95,.55,.7,1.4,'crateb',.3)
with B('orbit'):
    plinth_round(6.4); W.lathe(((3.7,.5),(3.7,.9),(3.55,1),(3.3,5.2),(3.5,5.4),(3.62,5.45),(3.62,5.85),(3.4,5.9)),'porc',n=40); W.lathe(((3.63,5.5),(3.7,5.55),(3.7,5.75),(3.63,5.8)),'gold',n=40)
    W.lathe(tuple((3.15*math.cos(t),5.85+3.05*math.sin(t)) for t in [H*i/9 for i in range(10)]),'steel',n=40); [W.tube([(3.2*math.cos(t)*math.sin(a),5.85+3.1*math.sin(t),3.2*math.cos(t)*math.cos(a)) for t in [H*i/9 for i in range(9)]],.05,'dsteel',5) for a in [i*math.pi/4 for i in range(8)]]; W.cbox(1,3.0,.7,'dark',y=7.1,z=2.1,rx=-.72,r=.08); W.ccyl(.42,2.4,'white',y=7.6,z=2.2,rx=1.0,n=24,b=.05); W.ccyl(.34,.1,'glass',y=8.27,z=3.23,rx=1.0,n=24)
    for i in range(10): a=i*2*math.pi/10; window(math.sin(a)*3.42,3.2,math.cos(a)*3.42,.8,1.3,ry=a,mull=0)
    sign('Orbital Guardian',0,1.35,6.35,6.2,.86); W.box(6.6,1.05,.2,'graph',y=.85,z=6.2,r=.04)
with B('city'):
    plinth(15,11); W.box(4.6,9.4,4.6,'graph',x=-4,y=.5,z=-1,r=.14,seg=3); W.box(4.8,.3,4.8,'gold',x=-4,y=9.9,z=-1,r=.06); [W.box(4.68,.06,4.68,'dsteel',x=-4,y=1.6+i*1.25,z=-1,r=0) for i in range(3)]; [window(-5.3+j*1.3,2.2+i*1.25,1.32,.8,.8,lit=(i+j)%2==0,frame='gold',mull=0) for i in range(2) for j in range(3)]; ac(-4.6,10.2,-1.6,.8); W.cyl(.04,2.4,'alu',x=-2.6,y=10.2,z=.6,n=6,b=0); W.cbox(3,1.9,.1,'dark',x=-4,y=5.45,z=1.33,r=.06)
    W.lathe(((2.7,.5),(2.7,.9),(2.6,1),(2.6,8),(2.45,8.9),(1.9,9.8),(1,10.45),(0,10.7)),'white',x=4,z=-1,n=40); [W.lathe(((2.62,0),(2.7,.05),(2.62,.1)),'red' if i==1 else 'gold',x=4,y=2.2+i*2.6,z=-1,n=40) for i in range(3)]; [window(4+math.sin(a)*2.55,3.4,-1+math.cos(a)*2.55,.6,1.1,ry=a,mull=0) for a in(-1.1,-.55,0,.55,1.1)]
    W.ccyl(.62,4,'alu',y=6.6,z=-1,rz=H,n=24,b=.05); [W.ccyl(.72,.16,'gold',x=q,y=6.6,z=-1,rz=H,n=24) for q in(-1.6,0,1.6)]; sign('Portfolio City',0,1.45,4.6,7,.95); W.box(7.4,1.2,.2,'graph',y=.88,z=4.46,r=.04)
with B('experience'):
    plinth(11,11)
    for i in range(6):
        w=8.4-i*.75
        with W.at(0,.5+i*3.1,0,i*.13): W.box(w,2.7,w,'white' if i%2 else 'porc',r=.14,seg=2); W.box(w+.6,.34,w+.6,'gold' if i%2 else 'green',y=2.72,r=.06,seg=2); [row(-w/2+.5,w/2-.5,1.4,w/2+.02,5,(w-1)/5-.3,1.3,ry=a,mull=0) for a in(0,H,math.pi,-H)]
        if i<5: railbox(0,0,w+.3,w+.3,.5+i*3.1+3.05) if i%2==0 else None
    W.cyl(.7,.8,'graph',y=19.1,n=20); W.cyl(.14,4.6,'alu',y=19.8,n=10); [W.ccyl(.03,1.4,'alu',y=21+i*.8,rz=H,n=6,b=0) for i in range(3)]; ac(1.2,19.1,-1,.6); sign('Experience tower',0,1.25,5.35,7.6,.95); W.box(8,1.2,.2,'graph',y=.7,z=5.2,r=.04)
with B('skills'):
    plinth(25,12,.4); names=json.load(open('skills.json'))
    for i,(s,k) in enumerate(names):
        x=-10.2+(i%6)*4.08; z=-4.4+(i//6)*2.95; h=.9+((i*7)%5)*.32; W.box(3.4,h,1.9,'chip',x=x,y=.44,z=z,r=.08,seg=2); W.cyl(.11,.02,'steel',x=x-1.4,y=.43+h,z=z+.65,n=12,b=0)
        for j in range(6):
            for q in(-1,1): W.poly(((0,.45),(.16,.45),(.22,.08),(.42,.08),(.42,0),(.14,0),(.08,.36),(0,.36)),.2,'gold',x=x-1.35+j*.54,y=.44,z=z+q*.95,ry=-q*H,r=0)
        sign(s,x+.1,.455+h,z,2.9,1.3,0,-H,k)
with B('certs'):
    plinth(19,9)
    for x in(-8.6,8.6):
        for z in(-3.6,3.6): W.lathe(((.62,.5),(.62,.7),(.45,.85),(.42,3),(.38,5.2),(.55,5.45),(.6,5.6),(.6,5.9)),'white',x=x,z=z,n=24)
    W.box(19,.8,9,'porc',y=5.9,r=.12,seg=2); W.box(19.3,.3,9.3,'gold',y=6.7,r=.07,seg=2); W.box(18,.2,8,'graph',y=7,r=.04); solar(-6,7.2,-1,0,4); solar(1,7.2,-1,0,4); [W.box(1.6,.08,.3,'lamp',x=x,y=5.84,z=0,r=0,cut=0) for x in(-5.2,0,5.2)]
    for x in(-5.2,0,5.2): W.lathe(((1.25,.5),(1.25,.65),(1,.8),(.9,1.4),(1.05,1.5),(1.05,1.6),(0,1.6)),'graph',x=x,n=30); W.lathe(((1.06,1.52),(1.1,1.55),(1.06,1.58)),'gold',x=x,n=30)
    sign('Certificate hall',0,6.32,4.6,5.6,.62)
with B('contact'):
    plinth_round(5.4); W.box(5,3,5,'porc',y=.5,r=.14,seg=2); W.box(5.3,.4,5.3,'red',y=3.5,r=.06); railbox(0,0,5,5,3.9); window(-2.52,2.1,1.5,1.2,1.1,ry=-H); door(-2.52,.5,-1.4,1.2,2,ry=-H); [window(x,2.1,2.52,1.1,1.1) for x in(-1.4,1.4)]
    for a in(-1,1):
        for b in(-1,1): W.tube([(a*1.5,3.9,b*1.5),(a*.45,12.6,b*.45)],.12,'white',8)
    for i in range(6): k=1.4-i*.17; y=4.8+i*1.45; W.tube([(-k,y,-k),(k,y,-k),(k,y,k),(-k,y,k),(-k,y,-k)],.06,'red' if i%2 else 'white',6); W.tube([(-k,y,-k),(k-.17,y+1.45,-k+.17)],.04,'alu',5); W.tube([(k,y,k),(-k+.17,y+1.45,k-.17)],.04,'alu',5)
    W.cyl(.8,.3,'graph',y=12.5,n=24,b=.05); [W.lathe(((0,0),(.5,.12),(.6,.35),(.45,.12)),'white',x=q*1.0,y=9+q,z=.9,rx=1.3,n=18) for q in(-1,1)]; sign('Contact station',-2.72,3.0,.05,2.7,.55,-H)
# ---------- companies he hopes to work for: original buildings, names in the city's own lettering ----------
def BS(id):
    p=place[id]; solid(p['x'],p['z'],p['w'],p['d']); return W.at(p['x'],0,p['z'],p['side']*H)
with BS('nvidia'): # a graphics card stood on end: finned heatsink, shroud and three fans
    plinth(14,11,m='vblack'); W.box(5.2,11.2,6.2,'vblack',x=-2.2,y=.5,z=.2,r=.2,seg=3); [W.cbox(5.6,.07,6.6,'alu',x=-2.2,y=1.0+i*.42,z=-.3,r=0,seg=1) for i in range(25)]
    W.box(3.9,11.3,.5,'vgreen',x=-2.2,y=.5,z=3.3,r=.16,seg=2)
    for y in(2.75,6.2,9.65): W.ccyl(1.62,.16,'dsteel',x=-2.2,y=y,z=3.56,rx=H,n=40,b=.03); W.ccyl(1.48,.17,'dark',x=-2.2,y=y,z=3.565,rx=H,n=40,b=0); W.ccyl(.34,.34,'vgreen',x=-2.2,y=y,z=3.68,rx=H,n=24,b=.03)
    for x in(-4.5,.1): W.box(.22,10.8,.3,'vglow',x=x,y=.8,z=3.34,r=.02)
    W.box(5.6,.35,6.8,'vgreen',x=-2.2,y=11.7,z=.1,r=.08,seg=2); ac(-3.2,12.05,-.8,.8); ac(-1.2,12.05,-.8,.8); W.cyl(.05,2.6,'alu',x=.1,y=12.05,z=2.2,n=6,b=0); W.cbox(.16,.16,.16,'rled',x=.1,y=14.7,z=2.2,r=0,seg=1)
    W.box(5.4,4.6,7,'vblack',x=3.6,y=.5,z=-.6,r=.14,seg=2); W.box(5.7,.35,7.3,'vgreen',x=3.6,y=5.1,z=-.6,r=.06); row(1.5,6,3.4,2.92,4,.85,1.3,lit=1); door(3.7,.5,2.92,1.5,1.9); [W.box(.5,1.1,3.4,'dark',x=1.9+i*.75,y=5.45,z=-.9,r=.05) for i in range(5)]; [W.box(.52,.08,3.2,'vglow',x=1.9+i*.75,y=6.2,z=-.9,r=0,cut=0) for i in range(5)]
    W.box(6,1.4,.2,'nsign',x=3.4,y=.55,z=4.86,r=.04); sign('NVIDIA',3.4,1.25,4.98,5.6,1.0,place['nvidia']['side']*H,0,'nvidia')
with BS('billing'): # a corner shop with a striped awning and a giant printed bill on the roof
    plinth(11,10); W.box(9.4,4,6.2,'porc',y=.5,z=-1.3,r=.14,seg=2); W.box(9.7,.35,6.5,'gold',y=4.4,z=-1.3,r=.07,seg=2); W.box(9,.16,5.8,'graph',y=4.7,z=-1.3,r=.03); row(-4.3,-1.0,1.8,1.82,3,.95,1.7,lit=1); row(1.9,4.3,1.8,1.82,2,1.0,1.7,lit=1); door(.45,.5,1.82,1.5,2.1)
    for i in range(12): W.cbox(.76,.1,1.75,'red' if i%2 else 'white',x=-4.18+i*.76,y=3.42,z=2.58,rx=.42,r=.03,seg=1); W.cyl(.38,.1,'red' if i%2 else 'white',x=-4.18+i*.76,y=3.0,z=3.3,n=14,b=.02) if False else W.cbox(.76,.34,.08,'red' if i%2 else 'white',x=-4.18+i*.76,y=2.9,z=3.36,r=.03,seg=1)
    W.box(5.4,1.5,3.2,'graph',y=4.85,z=-1.6,r=.22,seg=3); W.box(4.3,.14,.6,'dark',y=6.3,z=-.95,r=.03); W.cbox(.3,.3,.1,'gled',x=2.2,y=5.6,z=.02,r=.05,seg=1); W.cbox(.3,.3,.1,'lamp',x=1.7,y=5.6,z=.02,r=.05,seg=1)
    W.box(3.5,4.9,.12,'white',y=6.3,z=-.85,r=.03); [W.poly(((-.22,0),(.22,0),(0,.3)),.12,'white',x=-1.53+i*.438,y=11.18,z=-.85,r=0) for i in range(8)]
    W.cbox(1.9,.32,.05,'plum',y=10.6,z=-.77,r=.02,seg=1); [(W.cbox(1.5+.3*(i%2),.14,.04,'dsteel',x=-.65+.15*(i%2),y=9.95-i*.42,z=-.77,r=0,seg=1),W.cbox(.55,.14,.04,'dsteel',x=1.2,y=9.95-i*.42,z=-.77,r=0,seg=1)) for i in range(5)]
    W.cbox(3,.05,.04,'dark',y=7.95,z=-.77,r=0,seg=1); W.cbox(1,.28,.05,'dark',x=-.9,y=7.6,z=-.77,r=.02,seg=1); W.cbox(1.1,.28,.05,'red',x=.95,y=7.6,z=-.77,r=.02,seg=1); [W.cbox(.05+.05*(i*7%3),.55,.04,'dark',x=-1.2+i*.2,y=6.95,z=-.77,r=0,seg=1) for i in range(13)]
    ac(-3.6,4.88,-2.6,.6); vent(3.7,4.88,-2.8); crate(4.6,3.9,.7,.5); crate(4.55,3.2,.6,.5,'crateb',.2)
    W.box(5.6,1.15,.2,'graph',x=-1.4,y=.5,z=4.5,r=.04); sign('Billing app',-1.4,1.08,4.62,5.2,.9,place['billing']['side']*H)
with BS('anthropic'): # a calm research house: arches around a reading court, stepped roofs with gardens
    plinth(14,11,m='clayd'); W.box(12.4,3.6,7.4,'ivory',y=.5,z=-1.1,r=.18,seg=3); W.box(12.8,.32,7.8,'clay',y=4.1,z=-1.1,r=.08,seg=2); W.box(8.4,3.1,5.4,'ivory',x=-1.4,y=4.42,z=-1.6,r=.18,seg=3); W.box(8.8,.32,5.8,'clay',x=-1.4,y=7.5,z=-1.6,r=.08,seg=2); W.box(4.4,2.5,3.6,'ivory',x=-2.8,y=7.82,z=-1.9,r=.16,seg=3); W.box(4.8,.3,4,'clay',x=-2.8,y=10.3,z=-1.9,r=.08,seg=2)
    for i in range(6): # arcade
        x=-5+i*2; W.box(1.24,1.75,.16,'glass' if i%2 else 'wlit',x=x,y=.62,z=2.62,r=.02,cut=0); W.ccyl(.62,.16,'glass' if i%2 else 'wlit',x=x,y=2.37,z=2.62,rx=H,n=28,b=0)
        W.tube([(x+.72*math.cos(t),2.37+.72*math.sin(t),2.72) for t in [math.pi*j/10 for j in range(11)]],.09,'clay',7); [W.box(.17,1.85,.17,'clay',x=x+s*.72,y=.55,z=2.72,r=.02) for s in(-1,1)]
    row(-5,2.2,6,1.12,5,.9,1.4,mull=0); row(-4.5,-1.1,9.1,-.08,3,.7,1.1,mull=0)
    railbox(-.1,-1.1,12.4,7.4,4.42); [W.box(2.1,.4,.9,'wood',x=4.7,y=4.45,z=q,r=.04) for q in(-3.4,1.6)]; [W.lathe(((0,0),(.36,.1),(.5,.42),(.34,.78),(0,.9)),'leaf' if j%2 else 'leaf2',x=4.0+j*.7,y=4.75,z=q,n=12) for q in(-3.4,1.6) for j in range(3)]
    W.box(6.6,1.4,.2,'nsign',x=0,y=.55,z=4.86,r=.04); sign('Anthropic',0,1.25,4.98,6.2,1.0,place['anthropic']['side']*H,0,'anthropic')
with (solid(place['feedback']['x'],place['feedback']['z'],13,8) or W.at(place['feedback']['x'],0,place['feedback']['z'],math.pi)): # an open stage: five stars over a big speech bubble, benches and a letter box
    plinth(13,8); W.box(11.6,.5,.7,'graph',y=.5,z=-2.9,r=.08); [W.cyl(.16,5.6,'alu',x=x,y=.5,z=-2.9,n=16) for x in(-5.4,5.4)]
    W.tube([(5.4*math.cos(t),5.9+1.5*math.sin(t),-2.9) for t in [math.pi*i/20 for i in range(21)]],.17,'alu',10)
    st=[(math.sin(i*math.pi/5)*(1 if i%2==0 else .44),math.cos(i*math.pi/5)*(1 if i%2==0 else .44)) for i in range(10)][::-1]
    for i,t in enumerate((2.62,2.1,H,1.04,.52)): k=.62+.12*math.sin(t); W.poly(tuple((a*k,b*k) for a,b in st),.34,'line',x=5.4*math.cos(t),y=5.9+1.5*math.sin(t),z=-2.75,r=.05)
    W.box(7.4,3.5,.36,'white',y=1.6,z=-2.7,r=.17,seg=3,cut=0); W.poly(((-.9,0),(.9,0),(-1.3,-1.0)),.34,'white',x=-1.7,y=1.7,z=-2.7,r=.03); [W.ccyl(.42,.08,c_,x=x,y=3.3,z=-2.49,rx=H,n=28,b=.03) for x,c_ in((-1.6,'red'),(0,'line'),(1.6,'gled'))]
    for x in(-4.3,4.3): W.box(2.3,.12,.75,'wood',x=x,y=1.0,z=.5,r=.03); [W.box(.16,.5,.6,'graph',x=x+s*.9,y=.5,z=.5,r=.03) for s in(-1,1)]
    W.cyl(.09,1.1,'dsteel',x=0,y=.5,z=.9,n=12); W.box(1.0,.95,.75,'red',y=1.6,z=.9,r=.12,seg=2); W.box(.62,.1,.05,'dark',y=2.2,z=1.29,r=.01,cut=0); W.box(1.06,.08,.8,'gold',y=2.5,z=.9,r=.03)
    W.box(7,1.1,.2,'graph',y=.52,z=3.55,r=.04); sign('Feedback corner',0,1.07,3.67,6.4,.86,math.pi)
worker(46-2.6,45.3,math.pi,'wave',y=.5)
# plaza
W.box(17,.24,13,'conc',x=-21,z=47,r=.08,seg=2,cut=.8); [W.box(1.7,.03,1.9,'line',x=-28+i*2,y=.23,z=51.8-j*2.4,r=0,cut=0) if False else W.lathe(((.8,.22),(.8,.28),(.68,.28),(.68,.22)),'gold',x=-28+i*2,z=51.8-j*2.4,n=18) for i in range(8) for j in range(5)]
[tree(-31,41+i*4) for i in range(4)]; [W.box(2.6,.12,.7,'wood',x=-14+0*i,y=.55,z=42.2+i*9.6,r=.03) for i in range(2)]; [W.box(.2,.55,.6,'graph',x=-14+s,z=42.2+i*9.6,r=.03) for s in(-1,1) for i in range(2)]
W.cyl(3.1,.7,'graph',x=-38,z=44,n=40,b=.1,seg=2); W.lathe(((2.8,.68),(2.8,.74),(2.6,.74),(2.6,.68)),'line',x=-38,z=44,n=40); solid(-38,44,6,6); META['big']=[-38,44]
# ---------- six working yards ----------
def Y(cx,cz): yard(cx,cz); return W.at(cx,.16,cz)
def wp(cx,cz,x,z,ry,act,**k): worker(cx+x,cz+z,ry,act,y=.16,**k)
cx,cz=-36,19 # robot assembly cell with welding arms
with Y(cx,cz):
    fence(-5,-7,5,-7); fence(-5,-7,-5,1); fence(5,-7,5,1); conveyor(0,-3.4,9.4); W.box(2,.9,2,'dsteel',x=-3,z=-5.9,r=.06); W.box(2,.9,2,'dsteel',x=3,z=-5.9,r=.06); [W.cyl(.72,.6,'graph',x=x,z=-1,n=28,b=.05) for x in(-3,0,3)]; bench_electronics(-2.8,4.6,math.pi); [crate(4,3+i*1.1,.9,0,'crateb' if i%2 else 'crate',i*.2) for i in range(3)]; crate(4.1,3.4,.7,.9); [cone(x,2.2) for x in(-4.6,-1.4,1.6,4.6)]; rack(4.3,6.6,-H)
META['belts'].append([cx,cz-3.4,9.4,0,1.22]); [arm(cx+x,cz-1,math.pi,'weld',.76) for x in(-3,0,3)]; wp(cx,cz,-2.8,3.4,0,'type'); wp(cx,cz,1.6,4.2,2.6,'hammer')
solid(cx,cz-3,10.4,9); solid(cx-2.8,cz+4.8,3.4,1.6); solid(cx+4.1,cz+5,1.8,5)
cx,cz=36,19 # glove and electronics lab
with Y(cx,cz):
    for i in range(3): bench_electronics(-3.2,-5+i*4.6,H); bench_electronics(3.2,-5+i*4.6,-H)
    W.box(1.2,.1,14,'cream',r=0,cut=0) if False else None; mast(-5.2,7.2,7); [barrel(4.6+.7*(i%2),6.4+.6*(i//2),['blue','red','green'][i%3]) for i in range(3)]; tree(0,7,.8)
for i in range(3): wp(cx,cz,-1.9,-5+i*4.6,-H,['solder','type','solder'][i]); wp(cx,cz,1.9,-5+i*4.6,H,['type','solder','type'][i])
solid(cx-3.2,cz-.4,1.8,13); solid(cx+3.2,cz-.4,1.8,13)
cx,cz=-36,-7 # data centre
with Y(cx,cz):
    for r in(-3.6,.2):
        W.box(9.6,.14,1.9,'dsteel',z=r,r=.03); [rack(-4+i*1.18,r,0,.12) for i in range(8)]; W.box(9.4,.12,.5,'alu',y=3.2,z=r,r=.02); W.tube([(-4.6,3.3,r),(-5.2,3.3,r),(-5.2,.3,r)],.12,'gold')
    ac(-3.6,0,5.6,1.5); ac(-1,0,5.6,1.5); W.tube([(-3.6,1.2,4.7),(-3.6,2.2,3),(-3.6,3.3,.4)],.14,'alu'); W.tube([(-1,1.2,4.7),(-1,2.2,3),(-1,3.3,.4)],.14,'alu'); bench_electronics(3.4,5.8,math.pi)
wp(cx,cz,3.4,4.4,0,'type'); wp(cx,cz,-1.5,2.3,math.pi,'inspect'); wp(cx,cz,2.2,-1.6,0,'inspect',path=[[-4,-1.7],[4,-1.7]]); solid(cx,cz-3.6,9.8,1.8); solid(cx,cz+.2,9.8,1.8); solid(cx-2.3,cz+5.6,4.6,2); solid(cx+3.4,cz+6,3.4,1.6)
cx,cz=36,-7 # logistics yard
with Y(cx,cz):
    conveyor(-1,-4.6,8.6)
    for x in(-1,3.6):
        for q in range(3):
            for lv in range(3): crate(x+q*.0+ (q-1)*1.05,5.4+(lv%1),.95,lv*.95,['crate','crateb','crate'][(q+lv)%3],.05*(q-1)) if q+lv<4 else None
    for x in(-4.8,4.8): [W.box(.22,5.2,.22,'line',x=x,z=z,r=.04) for z in(1,6.8)]; W.box(.3,.3,6.2,'line',x=x,y=5.2,z=3.9,r=.05)
    W.box(10,.4,.4,'line',y=5.5,z=4,r=.06); W.box(.9,.5,.9,'graph',x=1,y=5.05,z=4,r=.06); W.cyl(.03,1.6,'dark',x=1,y=3.5,z=4,n=6,b=0); W.box(.9,.12,.9,'red',x=1,y=3.4,z=4,r=.03); W.cyl(.72,.6,'graph',x=2.6,z=-2.2,n=28,b=.05)
META['belts'].append([cx-1,cz-4.6,8.6,0,1.24]); arm(cx+2.6,cz-2.2,math.pi*.8,'pick',.76); wp(cx,cz,-4.4,-2.6,math.pi,'carry',path=[[-4.4,-2.4],[-2.4,3.4]]); wp(cx,cz,4.4,-1,-1.2,'wave'); solid(cx-1,cz-4.6,9,1.6); solid(cx+1.2,cz+5.4,8,1.6)
cx,cz=-36,-33 # ground station with a satellite being assembled
with Y(cx,cz):
    W.cyl(2.2,.4,'graph',x=-1.6,z=-3,n=36,b=.06); W.cyl(1.2,.7,'dsteel',x=-1.6,y=.4,z=-3,n=30); W.box(1.6,2.2,1.6,'gold',x=-1.6,y=1.2,z=-3,r=.08,seg=2); W.box(1.1,1.4,1.7,'white',x=-1.6,y=1.6,z=-3,r=.05); [W.cbox(2.2,.07,1.3,'blue',x=-1.6+s*2.1,y=2.4,z=-3,r=.01,seg=1) for s in(-1,1)]; W.lathe(((0,0),(.5,.08),(.85,.4),(.9,.4),(.5,0)),'white',x=-1.6,y=3.5,z=-3,n=24)
    [W.tube([(-5,0,-7+q*6.6),(-5,5,-7+q*6.6),(2,5,-7+q*6.6),(2,0,-7+q*6.6)],.1,'white',6) for q in(0,1)]; [W.box(.14,.14,6.6,'white',x=x,y=4.95,z=-3.7,r=0,cut=0) for x in(-5,-1.6,2)]; W.cyl(.72,.6,'graph',x=3.6,z=-3,n=28,b=.05); bench_electronics(-2.6,5.2,math.pi); bench_electronics(1.6,5.2,math.pi); mast(4.8,6.4,8)
arm(cx+3.6,cz-3,-H,'inspect',.76); wp(cx,cz,-2.6,3.8,0,'type'); wp(cx,cz,1.6,3.8,0,'type'); wp(cx,cz,-1.6,-.2,math.pi,'solder'); solid(cx-1.6,cz-3,6.4,4.6); solid(cx+3.6,cz-3,1.8,1.8); solid(cx-.5,cz+5.4,7.4,1.6)
cx,cz=36,-33 # print farm and charging docks
with Y(cx,cz):
    for i in range(4): W.box(1.9,.7,1.9,'dsteel',x=-3.6,z=-6+i*2.3,r=.05); printer(-3.6,-6+i*2.3,H,.7); W.box(1.9,.7,1.9,'dsteel',x=-.8,z=-6+i*2.3,r=.05); printer(-.8,-6+i*2.3,-H,.7)
    for i in range(3): W.box(1.7,.18,1.9,'graph',x=-3+i*3,z=5.8,r=.05); W.box(1.7,2.7,.3,'white',x=-3+i*3,z=4.95,r=.08,seg=2); W.box(1.2,.1,.36,'gled',x=-3+i*3,y=2.35,z=4.97,r=.02); W.box(1.2,1.5,.08,'graph',x=-3+i*3,y=.6,z=5.1,r=.03); W.box(.5,.3,.14,'gold',x=-3+i*3,y=1.3,z=5.13,r=.03); [W.box(.1,.9,.1,'gled',x=-3+i*3+s*.72,y=.9,z=5.1,r=.02,cut=0) for s in(-1,1)]
[wp(cx,cz,-3+i*3,5.85,0,'rest') for i in range(3)]; wp(cx,cz,2,-3,-H,'inspect',path=[[1.4,-6.4],[1.4,1.4]]); solid(cx-2.2,cz-2.5,5,9.4); solid(cx,cz+5.6,8,2.2)
for x,z,ry,pth in [(-4.8,40,0,None),(4.8,20,0,[[4.9,28],[4.9,10]]),(-4.9,-6,0,[[-4.9,2],[-4.9,-16]]),(6,-50.2,0,[[-12,-50.3],[12,-50.3]]),(41.6,30,0,[[41.8,28],[41.8,-42]]),(-12,54.6,2.6,None)]: worker(x,z,ry,'walk' if pth else 'wave',path=pth)
META['dogs']=[{'path':[[-9.6,27.4],[-9.6,10.6],[-5.4,10.6],[-5.4,27.4]]},{'path':[[8,1.6],[8,-15.6]]},{'path':[[-42,-22.9],[-42,-43]]},{'path':[[29,40],[29,54],[12,55.5],[12,40]]}]
# ---------- small parts between buildings ----------
props=[]
def free(x,z,m):
    if abs(x)>64 or abs(z)>62: return False
    for p in PL:
        if abs(x-p['x'])<(p['w'] or 18)/2+m+1.6 and abs(z-p['z'])<(p['d'] or 14)/2+m+2.4: return False
        if math.hypot(x-p['pad'][0],z-p['pad'][1])<4.6+m: return False
    for r in(32,6,-20,-46):
        if abs(z-r)<3.5+m+.5 and abs(x)<51: return False
    for r in(-46,0,46):
        if abs(x-r)<3.5+m+.5 and -51<z<(63 if r==0 else 37): return False
    if abs(abs(x)-36)<6.4+m and any(abs(z-q)<8.4+m for q in(19,-7,-33)): return False
    if math.hypot(x+38,z-44)<10+m: return False
    if abs(abs(x)-51.6)<1.3+m and -68<z<40: return False
    if abs(x)<12 and z>36: return False
    if abs(z-6)<4.6+m and abs(x)>46: return False
    if math.hypot(x,z-6)<9+m: return False
    if abs(z-38.4)<1.2+m or abs(z+66)<1.4+m: return False
    for w in META['workers']+[dict(path=d['path'],x=d['path'][0][0],z=d['path'][0][1]) for d in META['dogs']]:
        if abs(w['x'])<200 and not w.get('path') and math.hypot(x-w['x'],z-w['z'])<1.5+m: return False
        pt=w.get('path') or []
        if w in META['workers'] and w.get('y'): continue
        for a,b in zip(pt,pt[1:]+pt[:1]):
            L=max(1e-6,(b[0]-a[0])**2+(b[1]-a[1])**2); t=max(0,min(1,((x-a[0])*(b[0]-a[0])+(z-a[1])*(b[1]-a[1]))/L))
            if math.hypot(x-a[0]-t*(b[0]-a[0]),z-a[1]-t*(b[1]-a[1]))<1.2+m: return False
    return all(math.hypot(x-a,z-b)>c+m+.5 for a,b,c in props)
def cap(x,z,r,h,c):
    with W.at(x,0,z): W.cyl(r*1.02,.3,'graph',n=30,b=.05); W.lathe(((r,.3),(r,h*.12),(r*.94,h*.15),(r,h*.18),(r,h*.94),(r*.93,h),(r*.86,h)),c,n=32); W.cyl(r*.86,.06,'alu',y=h-.04,n=30,b=0); [W.cbox(r*1.5,.03,.06,'dsteel',y=h+.03,ry=a,r=0,seg=1) for a in(0,1.05,2.1)]; W.poly(((-.25,0),(.25,0),(.25,h*.6),(-.25,h*.6)),.05,'cream',y=h*.25,z=r*.99,r=0)
def sink(x,z,m,h):
    with W.at(x,0,z): W.box(m*1.9,.4,m*1.8,'alu',r=.05); [W.box(m*.1,h,m*1.7,'alu',x=-m*.85+i*m*.243,y=.38,r=.02,cut=1.5) for i in range(8)]
def qfp(x,z,m):
    with W.at(x,0,z):
        W.box(m*1.5,.7,m*1.5,'chip',y=.14,r=.08,seg=2); W.cyl(.12,.03,'steel',x=-m*.55,y=.83,z=-m*.55,n=12,b=0)
        for s in range(4):
            with W.at(ry=s*H): [W.poly(((0,.45),(.16,.45),(.22,.08),(.42,.08),(.42,0),(.14,0),(.08,.36),(0,.36)),.12,'gold',z=-m*.6+j*m*.24,x=m*.75,r=0) for j in range(6)]
def coil(x,z,m):
    with W.at(x,0,z): W.cyl(m,.35,'dark',n=28); W.cyl(m,.35,'dark',y=1.9,n=28); [W.lathe(((m*.8,0),(m*.88,.05),(m*.8,.1)),'gold',y=.38+i*.15,n=28) for i in range(10)]; W.cyl(m*.35,.2,'gled',y=2.2,n=16)
# the parts he builds with, enlarged on small stands that face the nearest road
from modules import modules
MODS=modules(W) # each part stands in the city once, beside a road and spread over all three boards
SPOTS=[(-7,54,1.5708),(10.5,25,0.0000),(-35,38.5,3.1416),(31.5,40,3.1416),(36,12,3.1416),(-61.5,0.5,0),(30,-14.5,3.1416),(-5.5,-25.5,0.0000),(61.5,0.5,0.0000),(-54,-22,1.5708),(8,-54,0.0000),(-45.5,-54,0.0000),(45.5,-54,0.0000),(96.5,26,3.1416),(133,-14,0.0000),(-79.5,13.5,3.1416),(-126.5,12,3.1416)]
def exhibit(x,z,ry,name,make,k,up,tilt):
    with W.at(x,0,z,ry):
        W.box(3.3,.42,2.7,'graph',r=.1,seg=2); W.box(3.05,.06,2.45,'conc',y=.4,r=.02); W.cbox(2.9,.5,.08,'graph',y=.62,z=1.27,rx=-.45,r=.03,seg=1); sign(name,0,.66,1.33,2.7,.4,ry,-.45,'tag')
        if tilt: W.cbox(.5,up*1.05,.16,'dsteel',y=.42+up*.5,z=-.62,rx=.12,r=.03,seg=1)
        with W.at(0,.5+up,-.35,0,tilt,0,k): make()
for (x,z,ry),k in zip(SPOTS,MODS): props.append((x,z,2.6)); exhibit(x,z,ry,*k); solid(x,z,2.9,2.9)
for i in range(12000):
    if len(props)>=17+30: break
    x,z=(rnd.random()-.5)*128,(rnd.random()-.5)*124
    if max(abs(x)/66,-z/64)>.79: continue
    m=.8+rnd.random()*.9
    if not free(x,z,m): continue
    props.append((x,z,m+1.4)); tree(x,z,.8+m*.3); solid(x,z,1.4,1.4)
# street lamps
def lamp(x,z,a):
    if any(math.hypot(x-p['pad'][0],z-p['pad'][1])<4 for p in PL): return
    META['lamps'].append([x,z]); solid(x,z,.3,.3)
    with W.at(x,0,z,a): W.cyl(.2,.25,'graph',n=14); W.cyl(.07,2.7,'dsteel',y=.2,r2=.05,n=10,b=0); W.tube([(0,2.85,0),(0,3.05,.2),(0,3.1,.8)],.05,'dsteel',7); W.cbox(.3,.1,.8,'graph',y=3.1,z=.95,r=.03); W.box(.22,.04,.64,'lamp',y=3.02,z=.95,r=0,cut=0)
for z in(32,6,-20,-46): [lamp(x,z-4.7,0) for x in range(-39,40,13) if x]
for x in(-46,0,46): [lamp(x+4.7,z,-H) for z in(24,14,0,-12,-26,-39) if not(x==0 and z in(14,0))]

# ---------- roundabout in the centre with the floating portrait ----------
solid(0,6,5,5)
with W.at(0,0,6):
    W.cyl(2.75,.35,'graph',n=56,b=.08,seg=2); W.lathe(((2.76,.16),(2.8,.2),(2.76,.24)),'gold',n=56); W.cyl(2.2,.3,'conc',y=.33,n=48,b=.05); W.cyl(1.0,.5,'graph',y=.6,r2=.8,n=40,b=.06,seg=2); W.lathe(((1.06,.6),(1.12,.66),(1.04,.74)),'gold',n=40); W.lathe(((.82,1.08),(.9,1.14),(.8,1.22),(.6,1.2),(.5,1.12)),'gold',n=36); W.cyl(.52,.06,'gled',y=1.1,n=30,b=0)
    for i in range(8): W.box(.5,.05,.16,'gled',y=.62,z=1.9,r=0,cut=0) if False else None
    for i in range(12):
        with W.at(ry=i*math.pi/6): W.box(.34,.06,.12,'lamp',y=.6,z=1.95,r=.015,cut=0)
    for i in range(4):
        with W.at(ry=i*H+H/2): W.tube([(0,.62,1.0),(0,.9,1.25),(0,1.5,1.15)],.06,'alu',8); W.cbox(.16,.16,.16,'lamp',y=1.55,z=1.12,r=.03)
[worker(math.sin(a)*1.72,6+math.cos(a)*1.72,a,'cheer',.62,k=.4) for a in(H/2,3*H/2,5*H/2,7*H/2)]
# ---------- bridges to the side boards ----------
STN=json.load(open('stunts.json'))
for s in(-1,1):
    with W.at(s*74,0,6):
        W.box(9.6,.6,9.4,'graph',y=-.605,r=.05); [W.box(9.5,.02,.62,'red' if i==0 else('conc' if i%2 else 'concd'),y=-.012,z=-3.9+i*.71,r=0,cut=0) for i in range(12)]; [rail(-4.6,q*4.45,4.6,q*4.45,0,.8,'gold') for q in(-1,1)]; [W.box(.5,3.6,.5,'white',x=a*4.4,y=-.6,z=b*4.9,r=.06) for a in(-1,1) for b in(-1,1)]; [W.box(.4,.16,.4,'lamp',x=a*4.4,y=3.02,z=b*4.9,r=.03) for a in(-1,1) for b in(-1,1)]
        for q in(-1,1): W.tube([(-4.4,2.9,q*4.9),(-2.2,1.5,q*4.9),(0,1.0,q*4.9),(2.2,1.5,q*4.9),(4.4,2.9,q*4.9)],.06,'gold',7)
    solid(s*74,6-4.9,9.4,.7); solid(s*74,6+4.9,9.4,.7)
# ---------- power and industry board ----------
def insul(x,y,z,n=4,m='redd'): W.lathe(tuple((r,y_) for i in range(n) for r,y_ in((.08,i*.2),(.2,i*.2+.05),(.08,i*.2+.12)))+((.06,n*.2),(0,n*.2)),m,x=x,y=y,z=z,n=14)
def transformer(x,z,ry=0):
    with W.at(x,0,z,ry):
        W.box(4.2,.3,3,'conc',r=.05); W.box(2.8,2,1.7,'alu',y=.3,r=.08,seg=2); [W.box(.08,1.7,.55,'dsteel',x=-1.2+i*.3,y=.45,z=s*1.1,r=.01,cut=0) for i in range(9) for s in(-1,1)]; [insul(q,2.3,0) for q in(-.9,0,.9)]; [W.cbox(.18,.18,.18,'gold',x=q,y=3.18,r=.03) for q in(-.9,0,.9)]; W.ccyl(.32,2.2,'alu',y=2.75,z=-.65,rz=H,n=20); W.box(.5,.7,.1,'line',x=-.9,y=.9,z=.86,r=.02)
    solid(x,z,4.4,3.4)
def tesla(x,z):
    with W.at(x,0,z): W.cyl(1.2,.4,'graph',n=32,b=.06); W.cyl(.5,3.6,'gold',y=.4,r2=.42,n=24); [W.lathe(((.5,0),(.54,.04),(.5,.08)),'brass',y=.6+i*.2,n=22) for i in range(17)]; W.lathe(((.2,4),(.9,4.15),(1.15,4.5),(.9,4.85),(.2,5),(0,5)),'alu',n=32); W.cyl(.09,.5,'alu',y=4.95,n=10); W.ccyl(.18,.3,'steel',y=5.5,n=14)
    solid(x,z,2.2,2.2); META['tesla'].append([x,5.5,z])
def cell(x,z,lv,c):
    with W.at(x,0,z):
        W.cyl(1.05,4.2,c,y=.2,n=36,b=.1,seg=2); W.cyl(1.1,.3,'graph',n=36,b=.05); W.cyl(1.0,.12,'alu',y=4.38,n=32); W.cyl(.42,.35,'alu',y=4.45,n=22); W.box(.62,3,.12,'dark',y=.85,z=1.02,r=.02,cut=0); [W.box(.46,.4,.1,'gled' if i<lv else 'chip',y=1.0+i*.55,z=1.06,r=.02,cut=0) for i in range(5)]
def turbine(x,z,k=1):
    with W.at(x,0,z,k=k): W.cyl(1.1,.4,'conc',n=28,b=.06); W.lathe(((.55,.4),(.42,3),(.28,11.4),(0,11.5)),'white',n=22); W.cbox(.8,.8,1.9,'white',y=11.8,z=-.2,r=.25,seg=3); W.cbox(.82,.12,1.2,'red',y=11.8,z=-.3,r=.03)
    solid(x,z,1.6,1.6); META['rotors'].append([x,11.8*k,z+.95*k,k])
def lattice(x,z,h=10):
    with W.at(x,0,z):
        for a in(-1,1):
            for b in(-1,1): W.tube([(a*.9,0,b*.9),(a*.22,h,b*.22)],.07,'dsteel',5)
        for i in range(6): k=.9-.68*i/6; y=i*h/6+.4; W.tube([(-k,y,-k),(k,y,-k),(k,y,k),(-k,y,k),(-k,y,-k)],.04,'dsteel',5); W.tube([(-k,y,k),(k,y+h/6,k)],.035,'dsteel',4); W.tube([(k,y,-k),(-k,y+h/6,-k)],.035,'dsteel',4)
        for q in(h*.78,h*.96): W.cbox(4,.14,.14,'dsteel',y=q,r=.02); [insul(s*1.8,q-.75,0,3,'blue') for s in(-1,1)]
    solid(x,z,2,2)
META.update(tesla=[],rotors=[])
E_=110
with W.at(E_,0,6): # the core: a small fusion ring
    plinth_round(8.4,.5); W.cyl(3.2,.7,'dsteel',y=.5,n=44,b=.08); W.cyl(1.5,.5,'gold',y=1.2,n=32); W.lathe(((3.6,8.6),(3.9,8.7),(3.9,9.3),(3.2,9.7),(1.6,10),(0,10.1)),'white',n=44); W.lathe(((3.92,8.85),(3.98,8.9),(3.92,9.1)),'gled',n=44); W.cyl(1.5,.5,'gold',y=8.15,n=32); W.cyl(.4,1.4,'alu',y=10,n=18); W.cbox(.4,.4,.4,'rled',y=11.5,r=.1)
    for i in range(8):
        with W.at(ry=i*math.pi/4): W.tube([(3.4,.6,0),(5.6,1.6,0),(6.4,4.6,0),(5.6,7.6,0),(3.6,8.9,0)],.42,'white' if i%2 else 'red',12); W.tube([(5.0,1.5,0),(5.75,4.6,0),(5.0,7.7,0)],.2,'gold',8); W.box(1.2,.5,1.2,'graph',x=6.4,y=.5,r=.06); W.box(.5,.08,.9,'gled',x=6.75,y=1,r=.02)
    sign('Power core',0,1.1,8.2,4.6,.8); W.box(5,1,.2,'graph',y=.65,z=8.05,r=.04)
solid(E_,6,15.4,15.4)
[transformer(E_-14+i*6.4,31.5) for i in range(3)]; tesla(E_+7.5,31); tesla(E_+13.5,31)
[cell(E_+20+(i%2)*2.7,24+(i//2)*2.7,[5,3,4,2,5,1][i],['blue','red','green'][i//2]) for i in range(6)]; solid(E_+21.4,26.7,5.6,8.2)
turbine(E_+26,-18); turbine(E_+26,-4,.85); turbine(E_+26,10)
[lattice(E_-26,z) for z in(-21,31)]; lattice(E_-26,16)
for q in(-1.8,1.8):
    for z0,z1 in((31,16),(16,-21)): W.tube([(E_-26+q,8.9 if j in(0,6) else 8.9-1.5*(1-((j-3)/3)**2),z0+(z1-z0)*j/6) for j in range(7)],.045,'dark',5)
for r in range(2): [solar(E_-20+i*4.6,.35,-9+0*r-24.4+r*2.2-0,0,3) if False else None for i in range(1)]
with W.at(E_,.0,-20): # robot factory line
    W.box(38,.16,11,'yard',r=.06,cut=2); conveyor(0,-2.4,34,0,.16); [W.cyl(.72,.6,'graph',x=x,y=.16,z=0,n=28,b=.05) for x in(-12,-6,0,6)]; [W.box(.4,7,.4,'white',x=x,y=.1,z=z,r=.05) for x in(-18.4,-6.2,6.2,18.4) for z in(-5,5)]; [W.box(.3,.5,10.4,'red',x=x,y=6.9,r=.05) for x in(-18.4,-6.2,6.2,18.4)]; [W.box(37.2,.4,.3,'white',y=7,z=z,r=.05) for z in(-5,0,5)]; [W.box(3,.12,.5,'lamp',x=x,y=6.8,z=-2.4,r=.02) for x in(-15,-9,-3,3,9,15)]
    [W.box(11.6,.1,1.5,'glass',x=x,y=7.42,z=z,r=.02,cut=0) for x in(-12.3,0,12.3) for z in(-3.4,-1.2,1.2,3.4)]; bench_electronics(-15.4,3.6,math.pi,.16); bench_electronics(3,3.6,math.pi,.16); [rack(-9.8+i*1.2,3.8,math.pi,.16) for i in range(3)]; W.box(9.6,1.3,.25,'graph',y=7.4,z=5.1,r=.05); sign('GESTRO and ARROW factory',0,8.05,5.25,8.6,1.05); W.cyl(1.9,.35,'graph',x=15.6,y=.16,z=1.6,n=36,b=.06); W.lathe(((1.91,.2),(1.95,.24),(1.91,.28)),'gold',x=15.6,y=.16,z=1.6,n=36); W.cyl(1.9,.35,'graph',x=11,y=.16,z=1.6,n=36,b=.06); W.lathe(((1.91,.2),(1.95,.24),(1.91,.28)),'gold',x=11,y=.16,z=1.6,n=36)
    W.box(2.2,1.1,2.2,'dsteel',x=-17.3,y=.16,z=-2.4,r=.06); W.box(2.4,3.4,2.4,'red',x=-17.4,y=.9,z=-2.4,r=.12,seg=2); W.box(1.6,1.6,.1,'dark',x=-17.4,y=1.6,z=-1.18,r=.02)
META['line']=[E_,-22.4,34,1.24]; [arm(E_+x,-20,math.pi,'weld' if i%2==0 else 'pick',.86) for i,x in enumerate((-12,-6,0,6))]; worker(E_-15.4,-17.8,0,'type',.16); worker(E_+3,-17.8,0,'type',.16); worker(E_-3.4,-18,2.6,'inspect',.16); worker(E_+7.4,-17.4,1.2,'think',.16)
[worker(E_+14.4+i*1.5,-13+.6*(i%2),0,'dance') for i in range(3)]; worker(E_-11,27.6,0,'inspect'); worker(E_+1.6,28.4,.6,'hammer'); worker(0,0,0,'walk',path=[[E_-10.4,-7],[E_-10.4,19]]); worker(0,0,0,'carry',path=[[E_+12,-6],[E_+12,20]])
solid(E_,-22.4,36,2.2); [solid(E_+x,-20,1.8,1.8) for x in(-12,-6,0,6)]; solid(E_+13.3,-18.4,8.4,3.6); solid(E_-1,-16.3,36,2.4)
[solar(E_-19+i*4.4,.1,-32+0,0,3) if False else None for i in range(8)]
META['dogs'].append({'path':[[E_-21,-9],[E_-21,22]]})
# ---------- playground and stunt board ----------
X_=-110
for r in STN['RAMPS']:
    L=r['x1']-r['x0']; w=r['z1']-r['z0']; cx,cz=(r['x0']+r['x1'])/2,(r['z0']+r['z1'])/2; hi=max(r['h0'],r['h1']); up=r['h1']>r['h0']; a=math.atan2(r['h1']-r['h0'],L); S_=math.hypot(L,hi)
    with W.at(cx,0,cz):
        W.poly(((-L/2,0),(L/2,0),(L/2,hi-.12)) if up else ((-L/2,0),(L/2,0),(-L/2,hi-.12)),w-.2,'graph',r=.02); W.cbox(S_,.14,w,'conc',y=hi/2-.07,rz=a,r=.03,seg=1); [W.cbox(S_,.3,.16,'red',y=hi/2,z=q*(w/2+.02),rz=a,r=.04,seg=1) for q in(-1,1)]
        with W.at(0,hi/2+.005,0,rz=a):
            for i in range(5): [W.cbox(1.5,.03,.32,'gold',x=-S_/2+S_*(i+.8)/5.6,z=q*.55,ry=-q*(.7 if up else -.7),r=0,seg=1) for q in(-1,1)]
for r in STN['WAVES']:
    n=60; L=r['x1']-r['x0']; w=r['z1']-r['z0']; pr=[(r['x0']+L*i/n-X_,r['h']*math.sin(math.pi*r['n']*i/n)**2) for i in range(n+1)]
    with W.at(X_,0,(r['z0']+r['z1'])/2):
        for i in range(n):
            (a,h0),(b,h1)=pr[i],pr[i+1]; W.cbox(math.hypot(b-a,h1-h0)+.02,.1,w,'gold' if i//5%2 else 'conc',x=(a+b)/2,y=(h0+h1)/2-.05,rz=math.atan2(h1-h0,b-a),r=0,seg=1)
lp=STN['LOOP']; n=44
with W.at(lp['x'],0,0):
    n=88
    def band(r0,z0,z1,m,sgn,skip=None): # one smooth strip following the spiral
        ps,ns=[],[]
        for i in range(n):
            if skip and not skip(i): continue
            q=[]
            for k,(ii,zz) in enumerate(((i,z0),(i+1,z0),(i+1,z1),(i,z1))):
                t=ii/n*2*math.pi; c=lp['za']+(lp['zb']-lp['za'])*ii/n; q.append(((-r0*math.sin(t),lp['r']-r0*math.cos(t),c+zz),(sgn*math.sin(t),sgn*math.cos(t),0)))
            for tri in(((0,1,2),(0,2,3)) if sgn>0 else ((0,2,1),(0,3,2))):
                for k in tri: ps.append(q[k][0]); ns.append(q[k][1])
        ps,ns=np.array(ps,np.float32),np.array(ns,np.float32); f=np.cross(ps[1::3]-ps[::3],ps[2::3]-ps[::3])
        if (f*ns[::3]).sum()<0: ps=ps.reshape(-1,3,3)[:,::-1].reshape(-1,3); ns=ns.reshape(-1,3,3)[:,::-1].reshape(-1,3)
        W.put((ps,ns),m)
    R=lp['r']+.02; w2=lp['w']/2; band(R,-w2,w2,'conc',1); [band(R-.012,q-.08,q+.08,'gold',1,lambda i:i%4<2) for q in(0,)]; [band(R+.26,-w2,w2,m,-1,lambda i,k=k:(i//4)%2==k) for k,m in((0,'red'),(1,'white'))]
    for q in(-1,1): W.tube([(-(R+.1)*math.sin(i/n*2*math.pi),lp['r']-(R+.1)*math.cos(i/n*2*math.pi),lp['za']+(lp['zb']-lp['za'])*i/n+q*(w2+.05)) for i in range(n+1)],.17,'gold',8)
    for q,z in((-1,lp['za']+3),(1,lp['zb']-3)): W.tube([(-6.6,0,z),(-4.7,lp['r']+1,z),(0,2*lp['r']+.9,z),(4.7,lp['r']+1,z),(6.6,0,z)],.17,'dsteel',8); [W.box(1.1,.25,1.1,'graph',x=s*6.6,z=z,r=.05) for s in(-1,1)]; [solid(lp['x']+s*6.6,z,1,1) for s in(-1,1)]
RD=STN['RIDES']
def pad(x,z,r,m): W.cyl(r,.1,m,x=x,z=z,n=44,b=.03); solid(x,z,r*1.75,r*1.75)
x,z=RD['swing']; pad(x,z,4.2,'blue')
with W.at(x,0,z): [W.tube([(s*2.9,0,q*1.5),(s*2.6,4.5,0)],.12,'red',9) for s in(-1,1) for q in(-1,1)]; W.ccyl(.12,5.6,'gold',y=4.5,rz=H,n=14)
x,z=RD['tramp']; pad(x,z,3.4,'green')
with W.at(x,0,z): W.lathe(((2.2,.55),(2.35,.62),(2.2,.7),(2.05,.62),(2.2,.55)),'red',n=40); W.cyl(2.08,.04,'dark',y=.6,n=40,b=0); [W.cyl(.07,.6,'alu',x=2.2*math.cos(a),z=2.2*math.sin(a),n=8,b=0) for a in [i*math.pi/4 for i in range(8)]]; [W.tube([(2.08*math.cos(a),.62,2.08*math.sin(a)),(1.85*math.cos(a),.64,1.85*math.sin(a))],.03,'gold',4) for a in [i*math.pi/14 for i in range(28)]]
x,z=RD['merry']; pad(x,z,4.4,'redd'); W.cyl(.5,.35,'dsteel',x=x,y=.05,z=z,n=24)
x,z=RD['seesaw']; pad(x,z,3.6,'gold')
with W.at(x,0,z): W.poly(((-.7,0),(.7,0),(.16,1.02),(-.16,1.02)),1.1,'red',r=.04); W.ccyl(.12,1.4,'gold',y=1.0,rx=H,n=14)
x,z=RD['slide']; pad(x,z,4.6,'dgreen')
with W.at(x,0,z):
    [W.box(.2,3.6,.2,'white',x=2.2+a*.8,z=b*.8,r=.03) for a in(-1,1) for b in(-1,1)]; W.box(2,.16,2,'red',x=2.2,y=2.6,r=.03); railbox(2.2,0,1.8,1.8,2.7); W.lathe(((1.6,3.6),(1.5,3.7),(0,4.9)),'gold',x=2.2,n=6); [W.ccyl(.05,1,'alu',x=3.5,y=.4+i*.4,rx=H,n=8,b=0) for i in range(6)]; [W.tube([(3.7,0,q*.5),(3.3,3.4,q*.5)],.06,'alu',7) for q in(-1,1)]
    path=[(1.3,2.65),(0,2.2),(-1.2,1.3),(-2.4,.55),(-3.4,.4)]
    for (a,b),(c,d) in zip(path,path[1:]): l=math.hypot(c-a,d-b); an=math.atan2(d-b,c-a); W.cbox(l+.1,.08,1.1,'blue',x=(a+c)/2,y=(b+d)/2,rz=an,r=.02,seg=1); [W.cbox(l+.1,.36,.08,'white',x=(a+c)/2,y=(b+d)/2+.14,z=q*.56,rz=an,r=.02,seg=1) for q in(-1,1)]
with W.at(X_+4,0,36.6): W.box(12,.3,.8,'graph',r=.05); [W.box(.3,3,.3,'dsteel',x=s*5,r=.04) for s in(-1,1)]; W.box(12,1.6,.3,'graph',y=2.4,r=.06); sign('Robot playground',0,3.2,-.17,10.6,1.3,math.pi)
with W.at(X_+29.6,0,-13): W.box(.3,2.6,.3,'dsteel',z=-3,r=.04); W.box(.3,2.6,.3,'dsteel',z=3,r=.04); W.box(.3,1.6,8,'graph',y=2.2,r=.06); sign('Stunt park',.17,3,0,7,1.3,H)
solid(X_+29.6,-13,.6,8.2); worker(X_-26,14,1.2,'wave'); worker(X_+17,16,-2.6,'talk',side=0); worker(X_+15.6,15.4,.55,'talk',side=1); worker(X_+27.5,14,-2,'wave'); META['dogs'].append({'path':[[X_-26,16],[X_+26,16]]})
for x,z in((-27,34),(-6,35),(8,35.5),(28.5,35),(-29,-22),(-29,12),(28.5,-24)): tree(X_+x,z if z>0 else z,1.05); solid(X_+x,z,1.4,1.4)
for x,z in((-29,-23),(29,-23.5),(29.5,34),(-20,-10.5),(-8,34.8),(4,35)): tree(E_+x,z,1.05); solid(E_+x,z,1.4,1.4)
for c_ in(E_,X_): [lamp(c_+q,z,0 if z<0 else math.pi) for q in(-14,14) for z in((-8.6,20.6) if c_>0 else(12.6,))]
# ---------- loose objects ----------
def pyramid(cx,cz,n):
    for lv in range(n):
        for i in range(n-lv): loose('box',cx+(i-(n-lv-1)/2)*.82,cz,lv*.63)
def pins(cx,cz,d): [loose('barrel',cx+d*r*.78,cz+(c-r/2)*.86) for r in range(4) for c in range(r+1)]
pyramid(-99,-1.4,4); pyramid(-120,-1.6,4); pins(-110,-1.8,-1); [loose('cone',-86+i*-2.6,12.6) for i in range(4)]; [loose('ball',x,z) for x,z in((-97.5,13.4),(-124,12.6),(-16,38.9),(11.5,55))]
[loose('cone',E_+15,-1+i*3.4) for i in range(5)]; pyramid(E_-6,-11.6,4); pins(E_+24,18,1)
[loose('cone',x,z) for x,z in((3.4,43),(-3.4,43),(3.4,47.5),(-3.4,47.5))]; pyramid(-7.4,30-3.4,3); pyramid(8,-37,3); [loose('box',9.4+i*.9,33+2.9) for i in range(2)]; pins(-28,-14.6,1) if False else None
for x in(-18.4,-6.2,6.2,18.4): [solid(E_+x,-20+z,.5,.5) for z in(-5,5)]
[solid(-14,42.2+i*9.6,2.7,.8) for i in range(2)]; [solid(X_+4+s*5,36.6,.5,.9) for s in(-1,1)]; solid(X_-3.7,-9.5,1.6,1.6); solid(X_+3.7,-11.5,1.6,1.6)
# monorail: loop of beam on pylons
TR=[]; R0=7; xa,xb,za,zb=-51.6,51.6,-66,38.4
def arc(cx,cz,a0): return [(cx+R0*math.cos(a0+i*H/8),cz+R0*math.sin(a0+i*H/8)) for i in range(9)]
TR=arc(xb-R0,zb-R0,0)+arc(xa+R0,zb-R0,H)+arc(xa+R0,za+R0,math.pi)+arc(xb-R0,za+R0,3*H); META['track']=[[round(a,3),round(b,3)] for a,b in TR]; YT=12.6
pts=TR+TR[:1]
for a,b in zip(pts,pts[1:]):
    L=math.hypot(b[0]-a[0],b[1]-a[1]); an=math.atan2(b[0]-a[0],b[1]-a[1]); W.box(.7,.7,L+.12,'conc',x=(a[0]+b[0])/2,y=YT-.7,z=(a[1]+b[1])/2,ry=an,r=.05,cut=4); [W.box(.1,.12,L+.05,'gold',x=(a[0]+b[0])/2+math.cos(an)*s*.3,y=YT-.02,z=(a[1]+b[1])/2-math.sin(an)*s*.3,ry=an,r=0,cut=0) for s in(-1,1)]
def pylon(x,z,ry): 
    with W.at(x,0,z,ry): W.box(1.6,.3,1.6,'graph',r=.06); W.lathe(((.6,.3),(.42,1),(.34,9.6),(.6,11.2),(.78,11.9)),'conc',n=18)
    solid(x,z,1.2,1.2)
for q in(-5,-4,-3,-2,-1,1,2): [pylon(s*51.6,{1:11.7,2:29}.get(q,q*11+(4 if q else 0)-(1.5 if q==-1 else 0)),0) for s in(-1,1)]
[pylon(q,38.4,0) for q in(-43,-12.6,12.6,36)]; [pylon(q,-66,0) for q in(-33,-22,-10,10,22,33)]
# edge-connector and board slab are made in the web page
# ---------- skyline towers, instanced ----------
T={}
def tower(kind,s,fl,body,trim):
    global W; keep=W; W=Part(); fh=1.05; h=fl*fh
    W.box(s+.5,.35,s+.5,'gold',r=.06); W.box(s-.12,h,s-.12,'glass',y=.35,r=0,cut=0)
    for i in range(fl+1): W.box(s+.06,.26,s+.06,body,y=.35+i*fh-.05 if i else .35,r=.04,cut=0)
    bays=int(s/.72)
    for a in range(4):
        with W.at(ry=a*H):
            for b in range(bays+1): W.box(.12 if 0<b<bays else .26,h,.12 if 0<b<bays else .26,body,x=-s/2+s*b/bays if 0<b<bays else (-s/2+.08 if b==0 else s/2-.08),y=.35,z=s/2-.05,r=0,cut=0) if b<bays or kind==0 or True else None
            for f in range(fl):
                for b in range(bays):
                    if rnd.random()<.18: W.cbox(s/bays-.14,fh-.32,.05,'wlit',x=-s/2+s*(b+.5)/bays,y=.35+f*fh+fh*.6,z=s/2-.055,r=0,seg=1)
    y=.35+h+.2; W.box(s+.2,.3,s+.2,trim,y=y-.05,r=.05)
    if kind==0: ac(-s*.2,y+.25,0,.6); vent(s*.28,y+.25,s*.25); W.cyl(.05,2.2,'alu',x=s*.3,y=y,z=-s*.3,n=6,b=0); W.cbox(.14,.14,.14,'rled',x=s*.3,y=y+2.3,z=-s*.3,r=0,seg=1)
    if kind==1: W.box(s*.66,1.6,s*.66,body,y=y+.2,r=.06); W.box(s*.72,.16,s*.72,trim,y=y+1.8,r=.03); [W.box(s*.5,.6,.05,'wlit',y=y+.7,z=q*s*.335,r=0,cut=0) for q in(-1,1)]; W.cyl(.06,2.8,'alu',y=y+1.9,n=6,b=0); W.cbox(.16,.16,.16,'rled',y=y+4.8,r=0,seg=1)
    if kind==2: W.cyl(s*.3,1.1,'alu',y=y+.6,n=22); W.lathe(((0,1.5),(s*.2,1.35),(s*.31,1.1)),'alu',y=y+.6,n=22); [W.cyl(.05,.6,'dsteel',x=a*s*.2,y=y+.1,z=b*s*.2,n=6,b=0) for a in(-1,1) for b in(-1,1)]; ac(s*.0,y+.2,-s*.34,.4)
    if kind==3: solar(-s*.28,y+.2,0,0,2) if s>2 else None; vent(-s*.3,y+.2,-s*.3); W.box(s*.4,.8,s*.3,'dsteel',x=s*.2,y=y+.2,z=-s*.28,r=.04)
    r=W.done(); W=keep; return r
defs=[(0,3.2,9,'porc','plum'),(1,3.6,13,'cream','gold'),(2,3.0,7,'alu','graph'),(3,3.4,11,'white','green'),(1,2.8,16,'dsteel','gold'),(0,3.0,12,'plum','cream')]
T=[tower(*d) for d in defs]; place_t=[[] for _ in defs]; spots=[]
for i in range(20000):
    if len(spots)>=74: break
    x,z=(rnd.random()-.5)*133,(rnd.random()-.5)*133
    if not(abs(x)>54.2 or (z<-60 and abs(x)>42.5)): continue
    if abs(z+66)<3.6 and abs(x)<54 : continue
    if z>58 or abs(z-6)<7.6 or abs(z-20)<9.8 or (x>0 and abs(z+23.5)<8.6): continue
    if any(math.hypot(x-a,z-b)<4.4 for a,b in spots): continue
    if math.hypot(abs(x)-64,abs(z)-64)<4.5: continue
    spots.append((x,z)); k=rnd.randrange(len(defs)); sc=.82+rnd.random()*.3; place_t[k].append([round(x,2),round(z,2),round(sc,3),rnd.randrange(4)]); solid(x,z,4*sc,4*sc)
META['towers']=place_t
