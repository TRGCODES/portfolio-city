import struct,sys
d=open(sys.argv[1],'rb').read();n=struct.unpack('<I',d[80:84])[0]
v={};idx=[]
for i in range(n):
    p=struct.unpack('<9f',d[84+50*i+12:84+50*i+48])
    for k in range(3):
        q=(round(p[3*k]*100),round(p[3*k+1]*100),round(p[3*k+2]*100)); idx.append(v.setdefault(q,len(v)))
assert len(v)<65536
open(sys.argv[2],'wb').write(struct.pack('<II',len(v),len(idx))+b''.join(struct.pack('<3h',*q) for q in v)+struct.pack('<%dH'%len(idx),*idx)); print(len(v),len(idx))
