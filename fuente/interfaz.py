# lámina con seis pantallas del móvil
import cv2,numpy as np
T='/home/claude/t/';fs=['n_home_g','n_cap_g','n_draft_g','n_bat_g','dp_hoops_mv','d_bot_g'];W=520;H=1125;g=26
out=np.full((2*H+3*g,3*W+4*g,3),(240,226,222),np.uint8)
for i,f in enumerate(fs):
    im=cv2.imread(T+f+'.png');h,w=im.shape[:2];im=cv2.resize(im,(W,round(h*W/w)),interpolation=cv2.INTER_AREA)[:H];y=g+(i//3)*(H+g);x=g+(i%3)*(W+g);out[y:y+im.shape[0],x:x+W]=im
cv2.imwrite('/home/claude/envio/interfaz.jpg',out,[cv2.IMWRITE_JPEG_QUALITY,90])
