import sys,numpy as np,cv2
def rev(f,W,H,out,bl=.10,q=92,sat=1.06):
    im=np.fromfile(f,np.float32).reshape(H,W,3);im=np.nan_to_num(im)
    s=cv2.resize(im,(W//4,H//4),interpolation=cv2.INTER_AREA);k=max(1,W/3840);b=np.zeros_like(s);br=np.maximum(s-.9,0)
    for r,w in((W/900,.5),(W/300,.3),(W/90,.2)): b+=w*cv2.GaussianBlur(br,(0,0),max(.6,r))
    im=im+bl*4*cv2.resize(b,(W,H),interpolation=cv2.INTER_LINEAR)
    a=np.array([[.59719,.35458,.04823],[.076,.90834,.01566],[.0284,.13383,.83777]],np.float32);c=np.array([[1.60475,-.53108,-.07367],[-.10208,1.10813,-.00605],[-.00327,-.07276,1.07602]],np.float32)
    x=im@a.T;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);x=np.clip(x@c.T,0,1)
    l=x.mean(2,keepdims=True);x=np.clip(l+(x-l)*sat,0,1);x=np.where(x<=.0031308,12.92*x,1.055*np.power(x,1/2.4)-.055)
    u=(np.clip(x,0,1)*255+.5).astype(np.uint8)[...,::-1];cv2.imwrite(out,u,[cv2.IMWRITE_JPEG_QUALITY,q] if out.endswith('jpg') else [cv2.IMWRITE_WEBP_QUALITY,q]);return u
if __name__=='__main__': rev(sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),sys.argv[4])
