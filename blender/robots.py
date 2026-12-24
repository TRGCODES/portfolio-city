from kit import *
H=math.pi/2
def robots():
    R={}
    # ---- humanoid worker, about 2.9 tall. Every part hangs from its own joint at (0,0,0)
    t=R['torso']=Part(); t.box(.86,.62,.5,'white',y=.42,r=.12,seg=3); t.box(.66,.44,.42,'graph',y=.04,r=.1,seg=2); t.box(.52,.3,.1,'red',y=.6,z=.24,r=.04,seg=2); t.cbox(.2,.1,.04,'scr',y=.76,z=.3,r=.015); t.box(.5,.62,.24,'porc',y=.38,z=-.33,r=.07,seg=2); t.box(.3,.06,.04,'gled',y=.88,z=-.45,r=.01); t.ccyl(.14,1.12,'gold',y=.86,rz=H,n=18); t.cyl(.12,.16,'dsteel',y=1.02,n=16)
    for i in range(3): t.cbox(.68,.03,.43,'dark',y=.13+i*.11,r=.01,seg=1)
    for s in(-1,1): t.tube([(s*.2,.1,-.24),(s*.3,.3,-.36),(s*.24,.55,-.44)],.03,'rub',6)
    h=R['head']=Part(); h.cyl(.1,.12,'dsteel',y=-.02,n=14); h.cut(.56,.5,.52,'white',[(0,.02,.27,.44,.2,.2)],y=.33,r=.15); h.cbox(.42,.18,.06,'dark',y=.35,z=.2,r=.02)
    for s in(-1,1): h.ccyl(.055,.03,'lamp',x=s*.11,y=.35,z=.24,rx=H,n=14,b=.008); h.ccyl(.12,.08,'gold',x=s*.29,y=.32,rz=H,n=18); h.cyl(.015,.26,'dsteel',x=s*.3,y=.36,n=6,b=0)
    h.cbox(.2,.05,.3,'red',y=.58,r=.02)
    p=R['pelvis']=Part(); p.cbox(.54,.24,.38,'graph',r=.08); p.cbox(.3,.2,.42,'red',y=-.02,r=.06); p.ccyl(.13,.72,'gold',y=-.08,rz=H,n=18)
    a=R['uarm']=Part(); a.put(g_lathe(((0,.2),(.13,.17),(.19,.08),(.2,-.02),(.15,-.12),(0,-.12)),20),'white'); a.cbox(.2,.42,.22,'porc',y=-.3,r=.07); a.cbox(.06,.24,.24,'red',x=.09,y=-.28,r=.02); a.ccyl(.1,.26,'gold',y=-.56,rz=H,n=16)
    a=R['farm']=Part(); a.cbox(.19,.4,.22,'white',y=-.24,r=.06); a.cbox(.13,.12,.14,'dsteel',y=-.48,r=.03); a.cbox(.2,.14,.1,'graph',y=-.58,r=.04)
    for i in range(3): a.cbox(.05,.17,.06,'dark',x=-.07+i*.07,y=-.7,r=.018,seg=1)
    a.cbox(.05,.12,.06,'dark',x=-.03,y=-.62,z=.09,r=.018,seg=1,rx=-.5); a.cbox(.02,.16,.1,'scr',x=.1,y=-.22,r=.006,seg=1)
    l=R['thigh']=Part(); l.ccyl(.16,.2,'gold',rz=H,n=18); l.cbox(.24,.5,.28,'white',y=-.32,r=.08); l.cbox(.26,.2,.1,'red',y=-.3,z=.12,r=.04); l.ccyl(.12,.28,'dsteel',y=-.64,rz=H,n=16)
    l=R['shin']=Part(); l.cbox(.21,.46,.25,'porc',y=-.28,r=.07); l.cbox(.15,.34,.08,'graph',y=-.26,z=.12,r=.03); l.ccyl(.03,.34,'alu',y=-.3,z=-.15,n=8,b=.01); l.ccyl(.08,.22,'gold',y=-.56,rz=H,n=14); l.cbox(.26,.15,.48,'graph',y=-.66,z=.07,r=.05); l.cbox(.27,.05,.5,'rub',y=-.73,z=.07,r=.015,seg=1)
    # ---- robot dog
    b=R['dbody']=Part(); b.cbox(.62,.4,1.5,'white',r=.12,seg=3); b.cbox(.46,.12,1.1,'graph',y=.21,r=.04); b.cbox(.64,.12,.9,'red',y=-.02,r=.03); b.cbox(.3,.1,.34,'dsteel',y=.3,z=-.3,r=.03); b.cyl(.13,.16,'dark',y=.26,z=.25,n=20); b.cyl(.135,.04,'gled',y=.33,z=.25,n=20,b=0); b.tube([(0,.05,-.74),(0,.18,-.9),(0,.42,-1.0)],.035,'rub',7)
    for s in(-1,1):
        for z in(-.55,.55): b.ccyl(.17,.14,'gold',x=s*.34,z=z,rz=H,n=18)
    h=R['dhead']=Part(); h.cbox(.2,.2,.2,'dsteel',z=.05,r=.05); h.cut(.46,.36,.5,'white',[(0,.02,.26,.36,.16,.16)],y=.06,z=.34,r=.1); h.cbox(.34,.14,.05,'dark',y=.08,z=.55,r=.02)
    for s in(-1,1): h.ccyl(.05,.03,'lamp',x=s*.09,y=.08,z=.58,rx=H,n=12,b=.006); h.cbox(.05,.18,.1,'red',x=s*.2,y=.3,z=.24,r=.02,rx=-.3)
    l=R['dup']=Part(); l.ccyl(.13,.12,'dsteel',rz=H,n=16); l.cbox(.13,.5,.2,'porc',y=-.25,r=.05); l.ccyl(.09,.16,'gold',y=-.5,rz=H,n=14)
    l=R['dlow']=Part(); l.cbox(.09,.48,.12,'graph',y=-.24,r=.03); l.ccyl(.085,.12,'rub',y=-.5,rz=H,n=14)
    # ---- six-axis arm. Base stays still, the rest moves
    t=R['aturret']=Part(); t.cyl(.62,.3,'dsteel',n=28,b=.05); t.box(.9,.8,.8,'red',y=.26,r=.14,seg=3); t.ccyl(.4,1.06,'graph',y=.86,rz=H,n=26,b=.05); t.ccyl(.26,1.14,'gold',y=.86,rz=H,n=22); t.box(.4,.5,.36,'graph',y=.3,z=-.52,r=.06)
    u=R['aupper']=Part(); u.cbox(.44,1.9,.5,'red',y=.95,r=.13,seg=3); u.cbox(.46,1.2,.22,'redd',y=.95,r=.04); u.ccyl(.33,.56,'red',y=0,rz=H,n=26,b=.05); u.ccyl(.32,.7,'graph',y=1.9,rz=H,n=24,b=.04); u.ccyl(.2,.78,'gold',y=1.9,rz=H,n=20); u.tube([(.27,.1,-.1),(.34,.6,-.24),(.34,1.3,-.24),(.28,1.75,-.12)],.05,'rub',8)
    f=R['afore']=Part(); f.cbox(.46,.5,.56,'red',r=.12,seg=3); f.cbox(.32,1.45,.34,'red',y=.85,r=.1,seg=2); f.ccyl(.19,.2,'graph',y=1.6,n=22); f.tube([(0,-.1,-.3),(.12,.5,-.3),(.05,1.4,-.2)],.045,'rub',8); f.cbox(.34,.3,.2,'white',y=.7,z=-.02,r=.03)
    w=R['awrist']=Part(); w.ccyl(.17,.34,'dsteel',rz=H,n=20); w.cyl(.15,.24,'graph',y=.1,n=18); w.cyl(.2,.07,'gold',y=.32,n=22); w.box(.34,.16,.2,'graph',y=.38,r=.03)
    for s in(-1,1): w.box(.08,.34,.16,'alu',x=s*.13,y=.5,r=.02); w.box(.05,.1,.14,'rub',x=s*.1,y=.76,r=.01)
    # ---- warehouse AGV, drone, monorail car
    g=R['agv']=Part(); g.box(1.5,.34,2.1,'white',y=.16,r=.12,seg=3); g.box(1.56,.12,2.16,'red',y=.14,r=.05); g.box(1.2,.1,1.7,'graph',y=.5,r=.04); g.box(1.3,.05,.1,'lamp',y=.34,z=1.03,r=.015); g.box(1.3,.05,.1,'rled',y=.34,z=-1.03,r=.015); g.cyl(.13,.12,'dark',y=.5,z=.92,n=18)
    for s in(-1,1):
        for z in(-.7,.7): g.ccyl(.2,.16,'rub',x=s*.7,y=.2,z=z,rz=H,n=18)
        g.cyl(.02,.8,'steel',x=s*.6,y=.56,z=-.9,n=8,b=0)
    g.cbox(1.24,.05,.05,'steel',y=1.36,z=-.9,r=.01)
    for i,(x,z,k,c) in enumerate([(-.3,-.35,.62,'crate'),(.36,-.4,.56,'crateb'),(-.05,.35,.6,'crate')]): g.box(k,k*.85,k,c,x=x,y=.6,z=z,r=.03,ry=.08*(i-1)); g.box(k+.02,.05,k+.02,'dark',x=x,y=.6+k*.4,z=z,r=.005,ry=.08*(i-1))
    d=R['drone']=Part(); d.cbox(.62,.24,.8,'white',r=.1,seg=3); d.cbox(.36,.1,.5,'graph',y=.14,r=.04); d.cbox(.2,.2,.2,'dark',y=-.2,z=.3,r=.05); d.ccyl(.06,.06,'scr',y=-.2,z=.42,rx=H,n=14,b=.01); d.cbox(.64,.07,.3,'red',r=.02); d.box(.5,.42,.5,'crate',y=-.74,z=-.1,r=.03); d.cbox(.52,.06,.52,'gold',y=-.5,z=-.1,r=.01)
    for s in(-1,1):
        for q in(-1,1): d.cbox(.09,.07,.82,'graph',x=s*.42,z=q*.42,r=.02,ry=s*q*.785); d.cyl(.09,.16,'gold',x=s*.7,y=-.02,z=q*.7,n=16); d.lathe(((.5,.05),(.53,.09),(.5,.13),(.47,.09),(.5,.05)),'dsteel',x=s*.7,y=.03,z=q*.7,n=26)
        d.cbox(.05,.05,.7,'graph',x=s*.3,y=-.3,r=.01,seg=1)
    c=R['train']=Part(); c.cbox(1.7,1.4,5.2,'white',y=.9,r=.4,seg=4); c.cbox(1.74,.5,4.5,'glass',y=1.12,r=.1); c.cbox(1.76,.12,5.0,'red',y=.62,r=.03); c.cbox(1.2,.12,3.6,'graph',y=1.62,r=.04); c.box(.7,.5,4.2,'graph',y=-.18,r=.06)
    for q in(-1,1): c.cbox(.24,.12,.06,'lamp',x=.5,y=.5,z=q*2.6,r=.02); c.cbox(.24,.12,.06,'lamp',x=-.5,y=.5,z=q*2.6,r=.02)
    for z in(-1.5,-.5,.5,1.5): c.cbox(1.78,.44,.8,'wlit',y=1.12,z=z,r=.05,seg=1)
    c=R['crt']=Part(); c.box(.72,.62,.72,'crate',r=.03); [c.cbox(.75,.07,.75,'wood',y=.62*q,r=.01,seg=1) for q in(.1,.9)]; c.cbox(.3,.2,.74,'white',y=.33,r=.005,seg=1)
    c=R['pcb']=Part(); c.box(.9,.08,.7,'green',r=.02); c.box(.3,.09,.3,'chip',y=.08,r=.02); [c.box(.1,.1,.08,'gold',x=-.32+i*.09,y=.07,z=.25,r=.01,cut=0) for i in range(8)]; [c.cyl(.06,.2,'dgreen',x=-.3,y=.07,z=-.2+i*.16,n=12,b=.01) for i in range(2)]
    # ---- moving pieces of the buildings
    for j,(w,L) in enumerate([(1.5,2.3),(1.35,2.05),(1.18,1.7)]):
        g=R['fing%d'%j]=Part(); g.cbox(w,L-.5,w,'white' if j<2 else 'red',y=L/2,r=.2,seg=3); g.cbox(w*.7,L-.9,.1,'graph' if j<2 else 'redd',y=L/2,z=w/2,r=.03); g.ccyl(.5,w+.16,'dsteel',rz=H,n=24,b=.05); g.ccyl(.3,w+.3,'gold',rz=H,n=20)
        for s in(-1,1): g.ccyl(.06,L-.6,'alu',x=s*w*.38,y=L/2,z=-w/2-.04,n=10)
    r=R['radar']=Part(); r.cyl(.5,.5,'dsteel',y=-.9,n=20); r.lathe(((0,-.35),(.8,-.3),(.95,0),(.8,.45),(.4,.72),(0,.8)),'red',n=30); r.cbox(1.1,.4,.4,'dark',z=.72,r=.08); r.cbox(.9,.1,.06,'rled',z=.94,r=.02); r.cyl(.03,.8,'alu',y=.7,n=6,b=0)
    s_=R['shutter']=Part(); s_.cbox(1.7,2.7,.26,'red',y=1.35,r=.06,seg=2); s_.cbox(1.3,.14,.32,'gold',y=2.2,r=.02); s_.cbox(1.3,.7,.3,'redd',y=1.1,r=.03)
    s_=R['sat']=Part(); s_.cbox(.7,.8,.7,'gold',r=.05); s_.cbox(.5,.5,.76,'white',r=.04); s_.lathe(((0,0),(.2,.03),(.34,.12),(.36,.12),(.2,0),(0,-.04)),'white',y=.5,n=20)
    for q in(-1,1): s_.ccyl(.03,.5,'alu',x=q*.5,rz=H,n=6,b=0); s_.cbox(1.3,.04,.62,'blue',x=q*1.3,r=.01,seg=1); [s_.cbox(.02,.05,.64,'alu',x=q*(.75+i*.28),r=0,seg=1) for i in range(5)]
    d=R['dish']=Part(); d.lathe(((0,0),(1,.12),(1.8,.5),(2.4,1.05),(2.46,1.05),(1.9,.42),(1,.02),(0,-.1)),'white',rx=1.0,n=36)
    with d.at(rx=1.0):
        for a in(0,2.09,4.19): d.tube([(2*math.cos(a),.75,2*math.sin(a)),(0,2.1,0)],.035,'alu',6)
        d.cyl(.16,.3,'red',y=2,n=14); d.cyl(.4,.3,'graph',y=-.4,n=18)
    d.box(.5,1.3,.5,'dsteel',y=-1.6,r=.08); d.cyl(.5,.3,'graph',y=-1.8,n=20)
    # ---- ARROW Lite, in the four steps the factory builds it: chassis, wheels, electronics, sensors
    r=R['aw1']=Part(); r.box(1.5,.12,2.2,'dark',y=.42,r=.05,seg=2); [r.box(.09,.34,2.2,'dark',x=s*.72,y=.44,r=.03) for s in(-1,1)]; [r.box(1.5,.34,.09,'dark',y=.44,z=s*1.06,r=.03) for s in(-1,1)]; r.box(.5,.05,.12,'red',y=.6,z=1.12,r=.01)
    r=R['aw2']=Part()
    for s in(-1,1):
        for z in(-.68,.68): r.ccyl(.4,.26,'rub',x=s*.95,y=.4,z=z,rz=H,n=26,b=.05); r.ccyl(.25,.28,'line',x=s*.95,y=.4,z=z,rz=H,n=18); r.ccyl(.07,.32,'white',x=s*.95,y=.4,z=z,rz=H,n=10); r.box(.3,.22,.5,'line',x=s*.62,y=.3,z=z,r=.03)
    r=R['aw3']=Part(); [r.box(.42,.09,.32,'white',x=x,y=.55,z=z,r=.01) for x in(-.35,.35) for z in(-.75,-.35,.05)]; r.box(.34,.07,.62,'dark',x=-.35,y=.64,z=-.4,r=.01); r.box(.2,.05,.2,'steel',x=-.35,y=.71,z=-.52,r=.01); r.box(.34,.2,.7,'blue',x=.38,y=.55,z=.62,r=.04); r.box(.3,.06,.3,'red',x=.35,y=.64,z=-.5,r=.01); [r.tube([(-.3,.7,-.2+i*.1),(0,.95+i*.03,-.1+i*.08),(.32,.68,-.45+i*.12)],.017,c,5) for i,c in enumerate(('red','gold','gled','white'))]
    r=R['aw4']=Part(); r.box(.9,.36,.08,'blue',y=.72,z=1.05,r=.02); [r.ccyl(.15,.16,'alu',x=s*.24,y=.9,z=1.13,rx=H,n=20) for s in(-1,1)]; [r.ccyl(.11,.02,'dark',x=s*.24,y=.9,z=1.22,rx=H,n=16,b=0) for s in(-1,1)]; r.box(.12,.75,.12,'dark',y=.55,z=.35,r=.02); r.box(.42,.5,.12,'dark',y=1.25,z=.38,r=.03); r.ccyl(.1,.1,'steel',y=1.55,z=.47,rx=H,n=16); r.ccyl(.05,.12,'scr',y=1.55,z=.48,rx=H,n=12,b=0); r.box(.34,.08,.34,'cream',x=-.4,y=.72,z=.55,r=.02); [r.box(.5,.05,.04,'lamp',x=s*.42,y=.66,z=1.1,r=0,cut=0) for s in(-1,1)]
    # ---- loose objects the rover can hit
    c=R['cone']=Part(); c.box(.42,.05,.42,'rub',r=.01); c.cyl(.16,.5,'redd',y=.05,r2=.04,n=16,b=0); c.cyl(.128,.1,'white',y=.22,r2=.1,n=16,b=0)
    c=R['barrel']=Part(); c.lathe(((0,0),(.3,0),(.33,.05),(.31,.28),(.34,.31),(.31,.34),(.31,.6),(.34,.63),(.31,.66),(.33,.92),(.3,.96),(0,.93)),'red',n=22); c.lathe(((.312,.4),(.316,.42),(.316,.52),(.312,.54)),'white',n=22)
    c=R['ball']=Part(); [c.put(g_lathe(tuple((.7*math.sin(t),.7-.7*math.cos(t)) for t in [math.pi*j/12 for j in range(a,b+1)]),24),m) for a,b,m in((0,3,'red'),(3,5,'white'),(5,7,'red'),(7,9,'white'),(9,12,'red'))]
    # ---- power board and playground moving pieces
    r=R['rotor']=Part(); r.lathe(((0,.7),(.22,.5),(.34,.1),(.34,-.2),(0,-.2)),'white',rx=H,n=20)
    for i in range(3):
        with r.at(rz=i*2*math.pi/3): r.cyl(.14,.5,'alu',n=12); r.poly(((-.12,.4),(.2,.5),(.34,1.3),(.1,5.2),(0,5.3),(-.08,5.2)),.09,'white',r=.03); r.poly(((-.075,4.4),(.16,4.4),(.1,5.2),(0,5.3),(-.08,5.2)),.1,'red',r=.02)
    r=R['swingseat']=Part(); [r.ccyl(.025,3.1,'steel',x=q*.62,y=-1.6,n=6,b=0) for q in(-1,1)]; r.box(1.3,.09,.6,'gold',y=-3.2,r=.03)
    r=R['plank']=Part(); r.cbox(6.6,.14,.8,'white',y=.12,r=.05); [r.cbox(1.1,.16,.84,'red',x=q*2.7,y=.13,r=.04) for q in(-1,1)]; [r.tube([(q*2.1,.18,-.25),(q*2.1,.75,-.25),(q*2.1,.75,.25),(q*2.1,.18,.25)],.05,'gold',7) for q in(-1,1)]
    r=R['merrygo']=Part(); r.cyl(2.7,.18,'white',n=48,b=.06,seg=2); r.lathe(((2.72,.06),(2.78,.1),(2.72,.14)),'gold',n=48); r.cyl(.16,3,'gold',y=.15,n=16); r.lathe(((2.9,3.0),(2.86,3.12),(0,4.1)),'red',n=12); r.lathe(((2.9,3.0),(0,3.2)),'white',n=12)
    for i in range(4):
        with r.at(ry=i*H): r.cyl(.05,2.9,'alu',x=2.4,y=.15,n=8,b=0); r.box(.9,.5,.7,['red','green','gold','blue'][i],x=1.75,y=.18,r=.1,seg=2)
    return R
