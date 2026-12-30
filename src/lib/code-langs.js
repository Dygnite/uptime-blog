/* Языки, которых нет в Shiki: запросы Prometheus и Loki, команды Redis, запросы Elasticsearch */
const lang=(name,patterns,more={})=>({name,scopeName:`source.${name}`,patterns,repository:{},...more});
const extra=(to,patterns)=>lang(`${to}-extra`,patterns,{injectTo:[`source.${to}`],injectionSelector:`L:source.${to} -string -comment`});
const comment={match:'(?:^|(?<=\\s))#.*$',name:'comment.line'};
const string={match:'"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\'|`[^`]*`',name:'string.quoted'};
const number={match:'(?<![\\w.:-])-?\\d+(?:\\.\\d+)?(?:ms|[smhdwy])?(?![\\w:.-])',name:'constant.numeric'};
const label={match:'[A-Za-z_]\\w*(?=\\s*(?:=~|!~|!=|=(?!=)))',name:'entity.name.tag'};
const query=[comment,string,label,
  {match:'\\b(?:by|without|on|ignoring|group_left|group_right|offset|bool|and|or|unless)\\b',name:'keyword.control'},
  {match:'(\\|)\\s*(json|logfmt|pattern|regexp|unpack|line_format|label_format|unwrap|decolorize|drop|keep)\\b',captures:{2:{name:'keyword.control'}}},
  {match:'\\b[a-z_][a-z0-9_]*(?=\\s*\\(|\\s+(?:by|without)\\b)',name:'entity.name.function'},number];
export const langs=[lang('promql',query),lang('logql',query),
  lang('redis',[comment,string,
    {match:'^\\s*((?:ACL|CLIENT|CLUSTER|CONFIG|DEBUG|FUNCTION|LATENCY|MEMORY|OBJECT|PUBSUB|SCRIPT|SLOWLOG|XGROUP|XINFO)\\s+[A-Z]+|[A-Z]+)\\b',captures:{1:{name:'entity.name.function'}}},
    {match:'(?<=\\s)[A-Z]{2,}(?=\\s|$)',name:'keyword.other'},number]),
  lang('elasticsearch',[comment,
    {match:'^\\s*(GET|POST|PUT|DELETE|HEAD)\\s+(\\S+)',captures:{1:{name:'keyword.control'},2:{name:'entity.name.function'}}},
    {include:'source.json'}],{embeddedLangs:['json']}),
  /* Дополнения к готовым грамматикам: слова PostgreSQL, блоки Jenkinsfile, пояснения после команд Dockerfile */
  extra('sql',[{match:'(?i)\\b(?:explain|analyze|buffers|vacuum|extension|partition|detach|attach|concurrently|reindex|returning)\\b',name:'keyword.other'},{match:'\\bstatus\\b',name:'meta.brace'}]),
  extra('groovy',[{match:'\\b[a-zA-Z]\\w*(?=\\s*\\{)',name:'keyword.control'},{match:'\\b[a-zA-Z]\\w*(?=\\()|\\b(?:sh|echo|label|branch)(?=\\s+[\'"])',name:'entity.name.function'}]),
  extra('dockerfile',[{match:'(?<=\\s)# .*$',name:'comment.line'}])];
