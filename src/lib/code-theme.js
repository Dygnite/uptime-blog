/* Цвета кода. Сами значения для светлой и тёмной темы лежат в src/styles/site.css (--c-*), здесь только что каким цветом красить */
const c=(name,...scope)=>({scope,settings:{foreground:`var(--c-${name})`}});
export const theme={name:'uptime',type:'light',colors:{'editor.foreground':'var(--ink)','editor.background':'var(--ice)'},settings:[
  {settings:{foreground:'var(--ink)',background:'var(--ice)'}},
  c('str','string','string.unquoted.block.yaml','punctuation.definition.string','constant.character.escape'),
  c('num','constant','variable.language','keyword.other.unit','support.constant','constant.other.option','variable.other.normal.shell','variable.other.positional','variable.other.special','variable.other.bracket.shell','variable.parameter.positional.shell','punctuation.definition.variable','string variable'),
  c('key','entity.name.tag','support.type.property-name','meta.object-literal.key','variable.other.property','variable.declaration.hcl','variable.other.readwrite.hcl','variable.other.assignment','entity.other.attribute-name','meta.attribute.python','support.type.property-name.json punctuation'),
  c('fn','entity.name.function','support.function','entity.name.command','entity.name.type','entity.name.class','support.class','support.type','storage.type.sql'),
  c('kw','keyword','storage','keyword.control','storage.type.function','storage.modifier','entity.name.function.sql','entity.name.type.hcl','support.type.hcl'),
  {scope:['keyword.operator','punctuation.separator','punctuation.section','punctuation.terminator','meta.brace','string.unquoted.argument','string.unquoted.plain.out.yaml','variable.other.readwrite.python'],settings:{foreground:'var(--ink)'}},
  c('kw','keyword.operator.logical.python','keyword.operator.expression','punctuation.separator.prompt','entity.other.prompt-prefix.shell-session','punctuation.definition.block.sequence.item.yaml'),
  c('com','comment','punctuation.definition.comment','meta.output.shell-session'),
]};
