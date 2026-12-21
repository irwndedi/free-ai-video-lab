import hashlib,json,os,subprocess as sp,sys,shutil
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
if not all(shutil.which(x) for x in ('ffprobe','ffmpeg')):
    sys.exit('Install FFmpeg and ffprobe first.')
test='--test' in sys.argv
Path('raw').mkdir(exist_ok=True)
Path('renders').mkdir(exist_ok=True)
clips=json.load(open('footage.json',encoding='utf8'))
for k,v in clips.items():
    if test and k!='a3':continue
    target=Path('raw')/(k+'.mp4')
    if not target.exists():
        print('Downloading',v['page'],flush=True)
        tmp=target.with_suffix('.part')
        sp.run(['curl','-fLsS','--retry','2','--max-time','180','-o',str(tmp),v['mp4']],check=True)
        if hashlib.sha256(tmp.read_bytes()).hexdigest()!=v['sha256']:
            sys.exit('Source changed. Check '+v['page'])
        tmp.rename(target)
    if hashlib.sha256(target.read_bytes()).hexdigest()!=v['sha256']:
        sys.exit('Wrong source for '+k+'. See '+v['page'])
if test:
    import edit
    cut=json.load(open('cuts.json'))[0]
    edit.run(edit.FFMPEG+['-ss',str(cut['start']),'-i','raw/a3.mp4','-vf',edit.build_vf(cut),'-frames:v','1','-q:v','2','renders/test.jpg'])
    print('First graded frame in renders/test.jpg')
else:
    for name in ['score','sound','edit','finish']:
        print(name,flush=True)
        sp.run([sys.executable,str(Path(name+'.py').resolve())],cwd='audio' if name=='score' else '.',check=True)
    print('Finished site/dua-jam.mp4')
