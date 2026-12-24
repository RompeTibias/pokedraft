import cv2,numpy as np,sys
out,H,*L=sys.argv[1:];H=int(H);o=[]
for f in L:
    n,_,y=f.partition(':');i=cv2.imread(f'/home/claude/t/{n}.png')
    if i is None: print('falta',n);continue
    y=int(y or 0);j=i[y:y+H];z=np.full((H,i.shape[1]+12,3),90,np.uint8);z[:j.shape[0],:j.shape[1]]=j;o.append(z);print(n,i.shape)
cv2.imwrite('/home/claude/t/'+out,np.hstack(o))
