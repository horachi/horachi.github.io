from PIL import Image, ImageFilter, ImageEnhance, ImageDraw
import sys
A='/mnt/user-data/attachments/5c8e76d2-7d3d-54a2-b326-cae496174850/'
S='/home/claude/work5/sohu/'
O='/home/claude/tianzishi8-source/hora-chinesenative/ketang/img/kq/'
src={
 'peacock':A+'dafd562a-image.png',   # 孔雀与车马（现代画）
 'loomstone':A+'e8fa1fdc-image.png', # 徐州画像石 纺织
 'hall':A+'fb6cf869-image.jpg',      # 汉墓壁画 厅堂
 'kneel':A+'9e65d7fb-image.png',     # 画像石 跪拜
 'konghou':S+'s2.jpg','changgui':S+'s3.jpg','shangtang':S+'s5.jpg',
 'cart':A+'7638ab5a-image.png','luoshen':A+'172bd299-image.png',
}
W,H=1920,1080
for k,f in src.items():
    im=Image.open(f).convert('RGB')
    bg=im.resize((W,int(W*im.height/im.width)) if im.width/im.height<W/H else (int(H*im.width/im.height),H))
    bg=bg.crop(((bg.width-W)//2,(bg.height-H)//2,(bg.width-W)//2+W,(bg.height-H)//2+H)).filter(ImageFilter.GaussianBlur(40))
    bg=ImageEnhance.Brightness(bg).enhance(0.55)
    warm=Image.new('RGB',(W,H),(60,40,20)); bg=Image.blend(bg,warm,0.35)
    bw,bh=820,640
    sc=min(bw/im.width,bh/im.height)
    fg=im.resize((int(im.width*sc),int(im.height*sc)),Image.LANCZOS)
    x=880-fg.width//2; y=385-fg.height//2
    sh=Image.new('RGBA',(fg.width+60,fg.height+60),(0,0,0,0));d=ImageDraw.Draw(sh);d.rectangle([30,30,fg.width+30,fg.height+30],fill=(0,0,0,150))
    sh=sh.filter(ImageFilter.GaussianBlur(14));bg.paste(sh,(x-22,y-14),sh)
    fr=Image.new('RGB',(fg.width+16,fg.height+16),(236,224,196));bg.paste(fr,(x-8,y-8));bg.paste(fg,(x,y))
    bg.save(O+k+'.webp',quality=82);print(k,fg.size,round(sc,2))
