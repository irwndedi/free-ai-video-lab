from pathlib import Path
from subprocess import run
import sys
run([sys.executable,'captions.py'],check=True)
assert len(list(Path('frames').glob('*.jpg')))==768
run(['ffmpeg','-v','error','-y','-framerate','24','-i','frames/%04d.jpg','-i','sound.m4a','-i','text.srt','-map','0:v','-map','1:a','-map','2:s','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,eq=contrast=1.035:saturation=1.05,ass=text.ass:fontsdir=fonts,fade=t=out:s=749:n=19','-c:v','libx264','-threads','6','-preset','fast','-crf','16','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:a','copy','-c:s','mov_text','-metadata:s:s:0','language=ind','-disposition:s:0','0','-movflags','+faststart','lampu-teras.mp4'],check=True)
