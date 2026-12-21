from pathlib import Path
import subprocess as sp
from PIL import Image
import math
out=Path('site')
out.mkdir(exist_ok=True)
r=Path('renders')
r.mkdir(exist_ok=True)
# A gentle shadow near the subtitle baseline, independent of the footage.
alpha=Image.new('RGBA',(4,1080))
for y in range(1080):
    a=round(128*min(1,max(0,(y-608)/423))**1.75)
    for x in range(4): alpha.putpixel((x,y),(3,8,11,a))
alpha.save('renders/shade.png')
ass=r"""[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.709
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Caps,Lato,96,&H00F3F9FF,&H00FFFFFF,&H93211910,&H35090402,-1,0,0,0,100,100,0,0,1,1.2,3,5,0,0,0,1
Style: Time,DM Serif Display,322,&H00CBE7FF,&H00FFFFFF,&H95070000,&H66000000,0,0,0,0,100,100,0,0,1,0,0,5,0,0,0,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
def ts(t):
    m=int(t*100+.001)
    return f'0:00:{m//100:02}.{m%100:02}'
def add(a,b,style,text):
    global ass
    ass+=f'Dialogue: 0,{ts(a)},{ts(b)},{style},,0,0,0,,{text}\n'
def clock(a,b,num,clip='',fade=''):
    for tags in [r'\1c&H090804&\1a&H32&\blur28\bord13\3a&H75&',r'\blur0.8']:
        add(a,b,'Time',r'{\pos(960,504)'+tags+clip+fade+'}'+num)
clock(0,47/24,'04.00')
for i,x in enumerate([183,175,167,158,148,142,132,123,115,106,97,88,79,69,59]):
    f=i+47
    v=round(x*7.5)
    clock(f/24,(f+1)/24,'04.00',fr'\clip(m 0 0 l {v+30} 0 {v+30} 334 {v} 398 {v-18} 705 {v-80} 1080 0 1080)')
clock(4.2,7.08,'06.00',fade=r'\fad(370,520)')
captions=[
(.21,1.64,'Jam empat pagi,'),
(1.71,3.56,'Bapak udah di stasiun.'),
(3.71,5.98,'Kereta aku baru sampai jam enam.'),
(7.43,9.48,'Dari rumah ke stasiun,'),
(9.58,11.25,'cuma sepuluh menit.'),
(12.03,13.32,'Pak…'),
(13.48,15.8,'kok dua jam lebih awal, sih?'),
(16.4,18.72,'Bapak udah nunggu kamu pulang…'),
(18.82,21.49,'sebelas bulan, Nak.'),
(21.58,23.23,'Dua jam lagi mah…'),
(23.41,25.17,'sebentar.')]
def stamp(t):
    return f'00:00:{int(t):02},{round(t*1000)%1000:03}'
srt=''
for idx,(a,b,line) in enumerate(captions,1):
    srt+=f'{idx}\n{stamp(a)} --> {stamp(b)}\n{line}\n\n'
    add(a,b,'Caps',r'{\pos(960,904)\blur1.5\fad(50,85)}'+line)
(r/'id.srt').write_text(srt,encoding='utf8')
(r/'film.ass').write_text(ass,encoding='utf8')
vf="[1:v]scale=1920:1080[shade];[0:v][shade]overlay=0:0,ass=renders/film.ass:fontsdir=fonts,drawbox=x=0:y=0:w=iw:h=50:c=black:t=fill,drawbox=x=0:y=1030:w=iw:h=50:c=black:t=fill,fade=t=out:s=601:n=23,format=yuv420p[v]"
sp.run(['ffmpeg','-loglevel','error','-y','-reinit_filter','0','-i','renders/silent.mp4','-i','renders/shade.png','-i','audio/mix.wav','-i','renders/id.srt','-filter_complex',vf,'-map','[v]','-map','2:a:0','-map','3:s:0','-c:s','mov_text','-metadata:s:s:0','language=ind','-disposition:s:0','0','-af','volume=3.5dB,alimiter=limit=0.80:level=0:latency=1','-c:a','aac','-b:a','224k','-c:v','libx264','-preset','fast','-crf','16','-maxrate','16M','-bufsize','32M','-threads','6','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-metadata','title=Dua Jam Lebih Awal','-movflags','+faststart','site/dua-jam.mp4'],check=True)
