#!/usr/bin/env python3
"""One-command build for the complete offline ELIZA application."""
import argparse, os, pathlib, shutil, subprocess, sys
root=pathlib.Path(__file__).resolve().parents[1]
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('--offline',action='store_true',help='Fail if a pinned data archive is missing; no downloads.')
p.add_argument('--from-packs',action='store_true',help='Use committed compiled reference packs; no upstream downloads.')
p.add_argument('--skip-tests',action='store_true',help='Build without running Node.js regression tests.')
a=p.parse_args()
if sys.version_info < (3,9):
    p.error('Python 3.9 or newer is required')
if not a.skip_tests and not shutil.which('node'):
    p.error('Node.js is required for tests. Install Node.js 22+ or use --skip-tests.')
def run(script,*args):
    subprocess.run([sys.executable,str(root/'scripts'/script),*args],cwd=root,check=True)
if a.from_packs:
    run('build-pack-manifest.py','--restore')
else:
    run('download-data.py',*(['--offline'] if a.offline else []))
    run('build-data.py')
    run('build-linguistic.py',*([] if a.offline else ['--download']))
    run('build-multilingual.py',*([] if a.offline else ['--download']))
    run('build-pack-manifest.py')
run('build-rules.py')
run('build-versions.py')
run('build-offline.py')
if not a.skip_tests:
    env={**os.environ,'ELIZA_PYTHON':sys.executable}
    for test in sorted((root/'tests').glob('*.test.cjs')):
        subprocess.run(['node',str(test)],cwd=root,env=env,check=True)
print('Ready:',root/'dist'/'eliza-offline.html')
