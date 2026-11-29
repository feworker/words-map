export type UsageItem={word_id:string;word:string;phrase:string;meaning:string;example:string;example_cn:string};
export type UsagePattern={id:string;kind:'substitution'|'collocation'|'fixed_expression';label:string;frame:string;note:string;items:UsageItem[]};
export type Word={id:string;headword:string;ipa:string;aliases:string[];senses:{meaning:string;book_id:string}[];kind:string};
export type Group={id:string;label:string;relation_type:string;member_ids:string[];memory_hint:string;ordered_member_ids?:string[]};
export type Edge={id:string;source:string;target:string;relation_type:string;directed:boolean;memory_hint:string;sense_constraint:string};
export type Graph={usage_patterns?:UsagePattern[];nodes:Word[];groups:Group[];edges:Edge[];adjacency:Record<string,{group_ids:string[];outgoing_edge_ids:string[];incoming_edge_ids:string[]}>;relation_types:Record<string,{label:string}>};
export function relations(g:Graph,id:string){const groups=g.groups.filter(x=>x.member_ids.includes(id));const pairs:Group[]=g.edges.filter(e=>e.source===id||e.target===id).map(e=>({id:e.id,label:g.relation_types[e.relation_type].label,relation_type:e.relation_type,member_ids:[e.source,e.target],memory_hint:e.memory_hint+' '+e.sense_constraint}));return [...groups.filter(x=>!x.relation_type.startsWith('curriculum_')),...pairs,...groups.filter(x=>x.relation_type.startsWith('curriculum_'))]}
export function neighbors(g:Graph,id:string,group?:Group){const nodes=new Map(g.nodes.map(x=>[x.id,x]));return (group?group.member_ids.filter(x=>x!==id):[...new Set(g.edges.filter(e=>e.source===id||e.target===id).map(e=>e.source===id?e.target:e.source))]).map(x=>nodes.get(x)!).filter(Boolean)}
export function meaning(w:Word){return [...new Set(w.senses.map(x=>x.meaning))].join('；')}
export type RecordItem={last:string;result:'got'|'unknown'};
export function day(){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'}).format(new Date())}
