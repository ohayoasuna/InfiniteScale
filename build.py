from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent / 'src')
read=lambda s:Path(s).read_text(encoding='utf-8-sig')
ver='InfiniteScale_V1.1'
out=Path('..')
html=read('frame.html').replace('//@THREE',read('three.min.js')).replace('//@SIM','\n'.join(read(f+'.js') for f in ('engine','bedroom','scope','micro','cosmos','deep','pilot'))).replace('@PLANET@',read('earth.b64').strip())
(out/(ver+'.html')).write_bytes(html.encode('utf-8'))
print('html',len(html))
