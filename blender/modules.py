# The boards, sensors and motors Rishabh builds with, modelled from their real sizes in millimetres and shown on small stands.
# x is right, z is towards the lower edge, y points out of the board; the top of the board is at y = 1.6
import math
from kit import P
H=math.pi/2
P.update({'pk':('#1b1e27',.42,.05,0),'pb':('#1d57b8',.38,.05,0),'pt':('#12808c',.4,.05,0),'pr':('#e04a48',.45,0,.5),'pp':('#6a43b0',.42,0,.12),'cer':('#d9c39b',.7,0,0),'tan':('#c9a06a',.6,0,0),'yel':('#f4c21f',.45,0,0),'trim':('#2f7de0',.35,0,0),'mqo':('#d9772b',.5,0,0),'cell':('#2fa39a',.35,.05,0),'term':('#2f9c5a',.45,0,0)})
def modules(W):
    b,c,cb,cc=W.box,W.cyl,W.cbox,W.ccyl
    def pcb(w,d,m,holes=(),r=1): b(w,1.6,d,m,r=r,cut=0); [(c(2,1.75,'gold',x=x,z=z,y=-.05,n=14,b=0),c(1.45,1.85,'dark',x=x,z=z,y=-.08,n=12,b=0)) for x,z in holes]
    def pins(n,x,z,dx=2.54,dz=0,head='dark'):
        for i in range(n): u,v=x+(i-(n-1)/2)*dx,z+(i-(n-1)/2)*dz; b(1.7,.35,1.7,'gold',x=u,y=1.6,z=v,r=0,cut=0); b(.75,1.5,.75,'steel',x=u,y=1.6,z=v,r=0,cut=0)
    def header(n,x,z,dx=2.54,dz=0): # right-angle pin header leaving the board edge
        L=n*2.54; b(L if dx else 2.5,2.5,2.5 if dx else L,'dark',x=x,y=1.6,z=z,r=.2,cut=0)
        for i in range(n): k=(i-(n-1)/2)*2.54; cb(.64 if dx else 9,.64,9 if dx else .64,'gold',x=x+(k if dx else 5),y=2.85,z=z+(5 if dx else k),r=0,seg=1)
    def ic(x,z,w,d,n=0,h=1.3,side='x',ry=0):
        with W.at(x,1.6,z,ry): b(w,h,d,'dark',y=.12,r=.15,cut=0); c(.35,.02,'steel',x=-w/2+.8,y=h+.12,z=-d/2+.8,n=8,b=0); [b(.9,.35,d/n*.5,'steel',x=s*(w/2+.35),z=-d/2+d*(i+.5)/n,r=0,cut=0) for i in range(n) for s in(-1,1)]
    def smd(*L,m='tan'):
        for x,z in L: b(1.7,.75,.9,m,x=x,y=1.6,z=z,r=0,cut=0); [b(.4,.8,.95,'steel',x=x+s*.8,y=1.6,z=z,r=0,cut=0) for s in(-1,1)]
    def led(x,z,m='rled'): b(1.6,.8,.9,m,x=x,y=1.6,z=z,r=0,cut=0)
    def btn(x,z): b(4,1.6,3.2,'steel',x=x,y=1.6,z=z,r=.2,cut=0); b(2,.8,1.4,'dark',x=x,y=3.2,z=z,r=.1,cut=0)
    def usb(x,z,ry=0,kind='micro'):
        with W.at(x,1.6,z,ry): w,h=(7.6,2.7) if kind=='micro' else (9,3.2); b(w,h,6.4,'steel',r=1.1 if kind=='c' else .5,seg=2,cut=0); b(w-1.4,h-1.3,.3,'dark',y=.65,z=3.15,r=0,cut=0)
    def pot(x,z,k=1): b(6.6*k,5*k,6.6*k,'trim',x=x,y=1.6,z=z,r=.3); c(1.7*k,.5,'gold',x=x+1*k,y=1.6+5*k,z=z+1*k,n=14,b=0); b(2.6*k,.2,.5*k,'dark',x=x+1*k,y=2.1+5*k,z=z+1*k,r=0,cut=0)
    def screwterm(n,x,z,m='trim'):
        for i in range(n): u=x+(i-(n-1)/2)*5; b(5,8.4,7.4,m,x=u,y=1.6,z=z,r=.3); c(1.6,.3,'steel',x=u,y=10,z=z-.6,n=12,b=0); b(2.6,.12,.5,'dark',x=u,y=10.3,z=z-.6,r=0,cut=0); b(3,3.4,.3,'dark',x=u,y=2.8,z=z+3.65,r=0,cut=0)
    def can(x,z,r,h): c(r,h,'alu',x=x,y=2.2,z=z,n=22,b=.4); b(r*2.1,.7,r*2.1,'dark',x=x,y=1.6,z=z,r=.6); cb(r*.9,.12,r*1.7,'dark',x=x+r*.45,y=2.25+h,z=z,r=0,seg=1)
    def antenna(x,z): # the printed zigzag on a WROOM module
        for i in range(5): b(1,.12,4.6,'gold',x=x-6+i*3,y=2.45,z=z,r=0,cut=0); b(3,.12,.8,'gold',x=x-4.5+i*3,y=2.45,z=z+(1.9 if i%2 else -1.9),r=0,cut=0) if i<4 else None
    def esp32():
        pcb(28.3,52,'pk',[(-11.8,-23.6),(11.8,-23.6),(-11.8,23.6),(11.8,23.6)]); b(18,.8,25.5,'pk',y=1.6,z=-12.2,r=.1); b(16,2.5,17.6,'alu',y=2.4,z=-9.2,r=.5,seg=2); antenna(0,-21.6)
        [b(.9,.3,.8,'gold',x=s*8.7,y=2.3,z=-16+i*1.3,r=0,cut=0) for i in range(14) for s in(-1,1)]; [pins(15,s*12.6,1,0,2.54) for s in(-1,1)]
        usb(0,23,0); btn(-7.6,21.6); btn(7.6,21.6); ic(-3,10,5,5); b(6.5,1.7,3.5,'dark',x=5,y=1.6,z=9,r=.1); b(3.2,.4,6.4,'steel',x=5,y=1.7,z=9,r=0,cut=0); led(-6,15); led(6.4,15,'gled'); smd((-1,15),(2,16),(-5,5),(1,5),(5,4.6))
    def esp32cam():
        pcb(27,40.5,'pk'); [pins(8,s*11.8,7,0,2.54) for s in(-1,1)]; b(14.6,2,15,'steel',y=1.6,z=11.6,r=.3); b(11,.1,1.2,'dark',y=3.6,z=5.6,r=0,cut=0); b(10,.1,8,'alu',y=3.6,z=12.5,r=0,cut=0)
        b(14,2.2,4,'dark',y=1.6,z=1.5,r=.2); b(7.6,.4,9,'tan',y=3.4,z=-3,r=.1); b(8.6,4.4,8.6,'dark',y=2.2,z=-8.6,r=.5,seg=2); c(3.7,2.2,'graph',y=6.6,z=-8.6,n=26,b=.3); c(2.5,.35,'dark',y=8.8,z=-8.6,n=22,b=0); c(1.5,.3,'glass',y=9,z=-8.6,n=18,b=0)
        b(3.8,1.4,3.2,'white',x=8.4,y=1.6,z=-16.4,r=.2); b(2.6,.2,2.2,'yel',x=8.4,y=3,z=-16.4,r=0,cut=0); ic(-8.6,-11,4,5,4); smd((-9,-17),(-5,-17.6),(8.6,-9),(8.6,-6))
    def c3():
        pcb(18,22.5,'pk'); [pins(8,s*7.8,1.2,0,2.54) for s in(-1,1)]; usb(0,-9.4,math.pi,'c'); ic(0,1.4,5,5); b(3.2,1.1,2.5,'steel',x=0,y=1.6,z=6.2,r=.1); btn(-3.6,-3.6); btn(3.6,-3.6); b(5.2,1.2,1.7,'pr',y=1.6,z=9.8,r=.1); led(-4.4,3); led(4.4,3,'gled'); smd((-4,6),(4,6),(0,-2.4))
    def mpu():
        pcb(21,16,'pb',[(-8,-5.6),(8,-5.6)]); pins(8,0,6.3); ic(0,-1.2,4,4,h=1); [b(.35,.3,.7,'steel',x=-1.5+i*.6,y=1.6,z=-1.2+s*2.3,r=0,cut=0) for i in range(6) for s in(-1,1)]; b(2.8,1.1,1.6,'dark',x=6,y=1.6,z=.4,r=.1); smd((-6,.4),(-6,2.4),(4.8,-2.8),(-3.6,-5),(2.6,-5.4)); led(-7.4,-1.8,'gled')
    def sonar():
        pcb(45,20.4,'pb',[(-20.4,-8),(20.4,-8),(-20.4,8),(20.4,8)])
        for x in(-13,13): c(8.1,12,'alu',x=x,y=1.6,z=-.4,n=40,b=.35); c(6.9,.1,'dsteel',x=x,y=13.56,z=-.4,n=36,b=0); [cb(13.2,.12,.35,'steel',x=x,y=13.72,z=-.4,ry=a,r=0,seg=1) for a in(0,.785,1.57,2.356)]; W.lathe(((3,13.62),(3.3,13.8),(3.6,13.62)),'steel',x=x,z=-.4,n=26); W.lathe(((5.6,13.62),(5.9,13.8),(6.2,13.62)),'steel',x=x,z=-.4,n=32)
        b(4.6,3.4,10.6,'steel',y=1.6,z=-4.2,r=1.6,seg=3); header(4,0,8.6); smd((-3.4,4),(3.4,4))
    def laser():
        pcb(25,10.8,'pp',[(-10.2,0),(10.2,0)]); pins(6,0,3.8); b(4.4,1.1,2.4,'dark',y=1.6,z=-2.4,r=.1); c(.55,.06,'glass',x=-1.4,y=2.7,z=-2.4,n=12,b=0); c(.4,.06,'rled',x=1.4,y=2.7,z=-2.4,n=12,b=0); ic(-6,-1.6,2.4,1.6,2,.9); ic(5.6,-1.4,2,1.6,2,.9); smd((-5.6,-4.2),(5.4,-4))
    def gas():
        pcb(20,32,'pb',[(-7.8,-13.8),(7.8,-13.8),(-7.8,13.8),(7.8,13.8)]); c(9,2.4,'mqo',y=1.6,z=-3.4,n=34,b=.3); c(8.2,3,'steel',y=4,z=-3.4,n=34,b=.3); W.lathe(((7.6,7),(7.6,11.4),(6.6,12.6),(0,12.9)),'alu',z=-3.4,n=34)
        [cb(12.6,.14,.3,'dsteel',y=12.95,z=-3.4+i*1.7,r=0,seg=1) for i in range(-3,4)]; [cb(.3,.14,12.6,'dsteel',x=i*1.7,y=12.95,z=-3.4,r=0,seg=1) for i in range(-3,4)]; [cb(.3,4.4,.3,'dsteel',x=7.65*math.sin(a),y=9.2,z=-3.4+7.65*math.cos(a),ry=a,r=0,seg=1) for a in [i*math.pi/9 for i in range(18)]]
        header(4,0,14.2); pot(-5.6,9.4,.7); ic(4.6,9,3.9,4.9,4); led(8,5.4); led(-8.4,5.4,'gled')
    def driver():
        pcb(20.5,20.5,'pr'); [pins(8,s*8.9,0,0,2.54) for s in(-1,1)]; ic(0,0,5.6,7.8,12); smd((-3,-7.6),(3,-7.6),(0,7)); b(3.4,1.9,2.8,'tan',x=-3.4,y=1.6,z=7.4,r=.1)
    def gps():
        pcb(26,36,'pb',[(-10.6,-15.6),(10.6,-15.6),(-10.6,15.6),(10.6,15.6)]); b(12.2,2.4,16,'alu',x=-3,y=1.6,z=-3,r=.3); [b(.8,.4,.8,'gold',x=-3+s*6.5,y=1.6,z=-9.6+i*1.1,r=0,cut=0) for i in range(12) for s in(-1,1)]; c(2.6,1.7,'steel',x=8.6,y=1.6,z=-6,n=20,b=.2); ic(8,3,4.4,4.8,4); led(8.6,9.4,'gled'); header(5,0,16.4); c(1.6,2.6,'gold',x=8.6,y=1.6,z=-11.8,n=12,b=.1)
        W.tube([(8.6,4.4,-11.8),(13,7,-13),(20,6,-9),(24,3,-4)],.7,'dark',7); b(25,1.2,25,'steel',x=33,y=-.4,z=0,r=.4); b(25,6.4,25,'cer',x=33,y=.8,z=0,r=.6); b(20.6,.2,20.6,'alu',x=33,y=7.2,z=0,r=0,cut=0); c(1.4,.5,'steel',x=34.6,y=7.4,z=1.6,n=14,b=.1)
    def oled():
        pcb(27.3,27.8,'pb',[(-11.6,-11.8),(11.6,-11.8),(-11.6,11.8),(11.6,11.8)]); pins(4,0,-12.2); b(26.7,1.5,19.3,'dark',y=1.6,z=.4,r=.2); b(23,.08,12,'graph',y=3.1,z=-1.4,r=0,cut=0); b(10,1,3.2,'tan',y=1.6,z=11.4,r=0,cut=0)
        [b(w,.08,1.1,'scr',x=-10.4+w/2,y=3.18,z=z,r=0,cut=0) for w,z in((13,-5.6),(18,-3.2),(9,-.8))]; [b(1.5,.08,h,'scr2',x=2+i*2.2,y=3.18,z=3.6-h/2,r=0,cut=0) for i,h in enumerate((2,3.4,2.6,4.4))]
    def ttmotor():
        W.lathe(((24,-13),(28,-13),(32.4,-11.5),(33,-8),(33,8),(32.4,11.5),(28,13),(24,13)),'rub',x=0,y=33,z=14,rx=H,n=44); [cb(3,1.8,24,'dark',x=33.2*math.sin(a),y=33+33.2*math.cos(a),z=14,rz=-a,r=0,seg=1) for a in [i*math.pi/14 for i in range(28)]]
        cc(26,16,'yel',y=33,z=17,rx=H,n=40,b=.8); [cc(5.6,17.2,'dark',x=16*math.sin(a),y=33+16*math.cos(a),z=17,rx=H,n=16,b=0) for a in [i*H*2/3 for i in range(6)]]; cc(6,20,'yel',y=33,z=17,rx=H,n=24,b=.5); cc(2.7,21.4,'white',y=33,z=17,rx=H,n=16,b=.2)
        cb(23,38,19,'yel',y=43,z=-13,r=1.6,seg=2); cc(10.4,27,'steel',y=74,z=-13,rx=H,rz=0,n=26,b=.6) if False else c(10,28,'alu',y=60,z=-13,n=28,b=.8); c(4,3,'white',y=88,z=-13,n=16,b=.3); [cb(3.4,.6,6,'gold',x=s*6,y=88.6,z=-13,r=0,seg=1) for s in(-1,1)]; [cc(1.7,19.6,'steel',x=x,y=y,z=-13,rx=H,n=10,b=0) for x in(-8.6,8.6) for y in(28,57)]
    def n20():
        b(12,10,15,'alu',y=0,z=-12,r=2.4,seg=3); b(12.2,10.2,1,'gold',y=-.1,z=-4.2,r=.2); b(12.2,10.2,1,'gold',y=-.1,z=4.6,r=.2); [cc(.7,8.6,'steel',x=x,y=y,z=.2,rx=H,n=8,b=0) for x in(-4.8,4.8) for y in(1.4,8.6)]
        for i,(x,y,r) in enumerate(((-2,6,3.2),(2.2,4,3),(-1.4,3.6,2.4),(1.6,6.2,3.4))): cc(r,1.3,'brass',x=x,y=y,z=-2.6+i*1.8,rx=H,n=20,b=.1); [cb(r*2.3,.5,1.2,'gold',x=x,y=y,z=-2.6+i*1.8,rz=a,r=0,seg=1) for a in [j*math.pi/6 for j in range(6)]]
        cc(1.5,10,'steel',y=5,z=9.6,rx=H,n=16,b=.1); c(2,1,'white',y=10,z=-12,n=12,b=.1); [cb(1.4,.4,4,'gold',x=s*3.4,y=5,z=-21,r=0,seg=1) for s in(-1,1)]
    def buck():
        pcb(66,36,'pb',[(-29.6,-14.6),(29.6,-14.6),(-29.6,14.6),(29.6,14.6)]); can(-21,-6,5,10.5); can(20,-7,5,10.5); b(12.4,7,12.4,'dark',x=5,y=1.6,z=-8.4,r=1.2,seg=2); c(4.6,.3,'graph',x=5,y=8.6,z=-8.4,n=24,b=0); pot(-6.6,-11.6,1); b(10,4.4,9,'dark',x=-8,y=1.6,z=1.4,r=.2); b(10,1.2,3,'steel',x=-8,y=1.6,z=7,r=0,cut=0)
        b(23,7,14.4,'white',x=12,y=1.6,z=9,r=.4); b(21,.1,12,'dark',x=12,y=8.6,z=9,r=0,cut=0)
        for i in range(3): # the red digits read 7.4
            x=5.4+i*6.6; seg=['abc','','bcfg'][i] if i!=1 else 'x'
            for s,(dx,dz,w,d) in dict(a=(0,-4,3,.8),b=(1.8,-2,.8,3.2),c=(1.8,2,.8,3.2),d=(0,4,3,.8),e=(-1.8,2,.8,3.2),f=(-1.8,-2,.8,3.2),g=(0,0,3,.8)).items(): b(w,.1,d,'rled' if s in seg else 'graph',x=x+dx-(1.6 if i==2 else 0),y=8.7,z=9+dz,r=0,cut=0) if i!=1 else None
        c(.7,.12,'rled',x=8.9,y=8.7,z=13,n=10,b=0); screwterm(2,-27,3.4); screwterm(2,29,3) if False else None; btn(-14,13.4); btn(-6,13.4); led(-20,13.6); led(-24,13.6,'gled')
    def ldr():
        pcb(14.5,32,'pb',[(0,4.6)]); header(4,0,14.4); [W.tube([(s*1.5,1.6,-13.4),(s*1.5,6,-13.4),(s*1.5,8,-15)],.35,'steel',5) for s in(-1,1)]
        with W.at(0,8.4,-15.4,rx=.5): c(3.4,2,'tan',n=26,b=.3); [b(4.6-abs(i)*.8,.1,.45,'mqo',y=2,z=i*.95,r=0,cut=0) for i in range(-2,3)]; [b(1,.12,2.6,'steel',x=s*2.4,y=2,r=0,cut=0) for s in(-1,1)]
        pot(0,-4.4,1); ic(0,9.6,3.9,4.9,4); led(-5.4,1.6); led(5.4,1.6,'gled'); smd((-5,8),(5,8))
    def cells():
        b(41,14,77,'dark',r=1.2); 
        for x in(-10,10): cc(9.1,65,'cell',x=x,y=11,z=0,rx=H,n=30,b=.6); cc(8.9,1.6,'white',x=x,y=11,z=31,rx=H,n=30,b=.2); cc(3,2.6,'steel',x=x,y=11,z=33.4,rx=H,n=16,b=.2); W.tube([(x+3*math.cos(t),11+3*math.sin(t),-33-t*.35) for t in [i*math.pi/4 for i in range(17)]],.45,'steel',5)
        W.tube([(14,8,38),(16,9,46),(10,8,54)],1.1,'pr',7); W.tube([(-14,8,38),(-16,9,46),(-12,8,54)],1.1,'dark',7)
    def uno():
        pcb(68.6,53.4,'pt',[(-20,-24),(31,-8.6),(31,19.4),(-21.4,24)],r=1.6); b(16.4,10.8,12.2,'steel',x=-32,y=1.6,z=-12,r=.5); b(.4,7.8,8.4,'dark',x=-40.2,y=3.2,z=-12,r=0,cut=0); b(13.6,10.8,9,'dark',x=-29,y=1.6,z=17.6,r=.8); cc(3.1,.5,'steel',x=-36,y=7.4,z=17.6,rz=H,n=16,b=0)
        with W.at(11,1.6,10): b(35.6,4.2,7,'dark',y=1,r=.3); c(1,.05,'graph',x=-16.4,y=5.2,n=10,b=0); [b(1.1,3,.4,'steel',x=-16.5+i*2.54,z=s*3.8,r=0,cut=0) for i in range(14) for s in(-1,1)]
        for n,x,z in((10,-3.6,-24.2),(8,21.4,-24.2),(8,4.6,24.2),(6,25.2,24.2)): b(n*2.54,8.4,2.5,'dark',x=x,y=1.6,z=z,r=.15); [b(1,.06,1,'gold',x=x+(i-(n-1)/2)*2.54,y=10,z=z,r=0,cut=0) for i in range(n)]
        can(-22,6,3.2,5.4); can(-14.6,6,3.2,5.4); b(11,3.4,4.4,'steel',x=-16,y=1.6,z=-3.6,r=1.8,seg=3); ic(-8,-10.6,7,7); btn(-26,-22.4); [pins(3,29.6,-3+i*2.54,2.54) if False else None for i in range(2)]; led(6,-14,'gled'); led(6,-17,'rled'); led(6,-11); smd((0,-14),(0,-11),(14,0),(20,0),(-4,2)); [b(.8,5,.8,'gold',x=28+i*2.54,y=1.6,z=-1+j*2.54,r=0,cut=0) for i in range(2) for j in range(3)]
    def ina():
        pcb(25.6,22.4,'pp',[(-10.6,-9),(10.6,-9),(-10.6,9),(10.6,9)]); screwterm(2,0,-6.4); pins(6,0,8.6); ic(0,3,3,3,4,1.1); b(6.4,.7,3.2,'dark',x=7.4,y=1.6,z=2,r=.1); smd((-6,3),(-6,5),(5,5.4))
    # name, model, units per mm, height above the stand, how it stands (tilt)
    return [('ESP32 board',esp32,.066,1.75,1.12),('ESP32-CAM',esp32cam,.085,1.75,1.12),('HC-SR04 sonar',sonar,.085,1.0,1.2),('MPU6050 gyro',mpu,.15,1.3,1.1),('MQ-6 gas sensor',gas,.095,1.55,1.05),('Arduino Uno',uno,.058,1.6,1.1),('VL53L0X laser',laser,.145,.9,1.1),('TB6612 driver',driver,.14,1.5,1.1),('GPS module',gps,.062,1.2,1.05),('OLED display',oled,.11,1.55,1.15),('TT motor',ttmotor,.04,0,0),('ESP32-C3 mini',c3,.13,1.5,1.12),('N20 motor',n20,.115,.75,.35),('LM2596 buck',buck,.056,1.05,1.05),('LDR light sensor',ldr,.1,1.65,1.1),('18650 cells',cells,.042,1.7,1.05),('INA219 meter',ina,.12,1.4,1.05)]
