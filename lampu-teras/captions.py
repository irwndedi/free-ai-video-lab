from pathlib import Path
cues=[
(.24,1.65,'Jam sebelas malam.'),
(1.67,3.9,'Bu Nisa baru pulang|dari pabrik.'),
(4.32,5.65,'Dari ujung gang,'),
(5.68,7.96,'dia kira di rumahnya|ada hajatan.'),
(8.29,9.78,'Lampu ruang tamu,'),
(9.84,10.86,'dapur,'),
(10.9,11.96,'sampai kamar mandi…'),
(12,13.12,'nyala semua.'),
(13.23,15.02,'Dek, Ibu kan cuma minta'),
(15.04,16.78,'nyalain lampu teras.'),
(16.88,19.36,'Kok semuanya nyala?'),
(19.7,21.12,'Aku nggak tahu saklarnya'),
(21.13,22.55,'yang mana, Bu.'),
(23.04,25.69,'Takut Ibu pulang|gelap-gelapan.'),
(26.72,29.13,'Buat kamu yang baru|pulang kerja…'),
(29.4,31.52,'selamat sampai di rumah.')]
ass="""[Script Info]
ScriptType: v4.00+
PlayResX: 720
PlayResY: 1280
WrapStyle: 2
ScaledBorderAndShadow: yes
YCbCr Matrix: TV.709
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Story,Lato,52,&H00F6FAFF,&H00FFFFFF,&H001C1020,&H770B0712,-1,0,0,0,100,100,0,0,1,3,2,2,26,26,206,1
Style: Clock,Lato,35,&H00CDFAFF,&H00FFFFFF,&H7A210D10,&H6A100800,-1,0,0,0,100,100,2,0,1,1,2,8,10,10,118,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
def a(t):return f'0:00:{t:05.2f}'
def b(t):return f'00:00:{t:06.3f}'.replace('.',',')
srt=''
for i,(u,v,label) in enumerate(cues):
 text=label.replace('|',r'\N')
 tone=r'\1c&H73DDFF&' if i in (7,11,12,13,15) else ''
 ass+=f'Dialogue: 0,{a(u)},{a(v)},Story,,0,0,0,,{{\\fad(65,70)\\blur0.55{tone}}}'+text+'\n'
 srt+=f'{i+1}\n{b(u)} --> {b(v)}\n'+label.replace('|','\n')+'\n\n'
Path('text.ass').write_text(ass,encoding='utf8')
Path('text.srt').write_text(srt,encoding='utf8')
