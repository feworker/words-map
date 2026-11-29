import json,hashlib
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
source=ROOT/'data/graph-source.json'
ipa_source=ROOT/'data/pronunciation.json'
ipas=json.loads(ipa_source.read_text())
graph=json.loads(source.read_text());assert len(graph['nodes'])==1235
for w in graph['nodes']:
 assert w['headword'] in ipas and ipas[w['headword']].strip('/ '),w['headword']
 w['ipa']=ipas[w['headword']]
# Public application needs neither repeated provenance nor original occurrences.
public={'adjacency':{},'nodes':[{k:w[k] for k in ['id','headword','aliases','senses','kind','ipa']} for w in graph['nodes']],
 'groups':[{k:v for k,v in g.items() if k not in ['evidence']} for g in graph['groups']],
 'edges':[{k:v for k,v in e.items() if k!='evidence'} for e in graph['edges']],
 'relation_types':graph['relation_types'],'usage_patterns':graph['usage_patterns'],
 'coverage':graph['coverage'],'metadata':{'ipa':{'accent':'en-GB','source':'open-dict-data/ipa-dict en_UK with existing editorial corrections','source_sha256':hashlib.sha256(ipa_source.read_bytes()).hexdigest(),'note':'专名及多词表达含编辑转写，待教学复核；朗读模型为美式英语。'}}}
(ROOT/'public/graph.json').write_text(json.dumps(public,ensure_ascii=False,separators=(',',':')))
(ROOT/'public/ipa.json').write_text(json.dumps({w['id']:{'headword':w['headword'],'ipa':w['ipa']} for w in graph['nodes']},ensure_ascii=False,separators=(',',':')))
print('IPA coverage',len(ipas),'compact graph bytes',(ROOT/'public/graph.json').stat().st_size,'original',source.stat().st_size)
