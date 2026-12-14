import json, re, sys, difflib
from num2words import num2words
sys.path.insert(0,'/home/claude/analysis')
import ttslib as T
src=open('/home/claude/analysis/asr_check.py',encoding='utf-8').read()
ns={'re':re,'num2words':num2words,'T':T}
exec(src[src.index('def num_words'):src.index('def cer')], ns)
norm=ns['norm']
def missed(ref,hyp):
    r=norm(ref).split(); h=norm(hyp,1).split()
    sm=difflib.SequenceMatcher(None,r,h,autojunk=False); out=[]
    for tag,i1,i2,j1,j2 in sm.get_opcodes():
        if tag!='equal': out.append((' '.join(r[i1:i2]),' '.join(h[j1:j2])))
    return out
if __name__=='__main__':
    d=json.load(open(sys.argv[1] if len(sys.argv)>1 else '/home/claude/asr/ab.json'))
    vars_=sys.argv[2].split(',') if len(sys.argv)>2 else ['A_roh','C_neu']
    for name in ('thorsten','kerstin'):
        for var in vars_:
            ms=[]
            for x in d['detail']:
                if x['v']==name and x['var']==var: ms+=missed(x['ref'],x['hyp'])
            if ms: print(f'== {name} {var}: {len(ms)} Abweichungen'); print('   '+' | '.join(f'{a}→{b}' for a,b in ms)[:1700])
