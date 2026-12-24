import sys,numpy as np,cv2
sys.path.insert(0,'/home/claude/esc')
from rev import rev
n,W,H=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);f=f'/tmp/F_{n}.f32'
u=rev(f,W,H,f'/home/claude/esc/out/{n}.jpg');q=int(sys.argv[4]) if len(sys.argv)>4 else 84
cv2.imwrite(f'/home/claude/esc/out/{n}.webp',u,[cv2.IMWRITE_WEBP_QUALITY,q]);cv2.imwrite(f'/home/claude/esc/out/{n}-2k.webp',cv2.resize(u,(1920,round(H*1920/W)),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,q])
m=np.fromfile(f+'.m',np.float32).reshape(H,W,3);z=np.log(np.clip(m[...,0],1,400))/6;m[...,0]=z;m=cv2.resize(np.clip(m,0,1),(1280,round(H*1280/W)),interpolation=cv2.INTER_AREA);cv2.imwrite(f'/home/claude/esc/out/{n}-m.webp',(m*255+.5).astype(np.uint8)[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,90])
