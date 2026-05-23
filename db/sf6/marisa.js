export default [
  { char:"Marisa", name:"Heavy punish Gladius", diff:1, dmg:"~2800", steps:[
    {btn:'HP',label:'st.HP'},
    {dir:'236',btn:'HP',label:'236HP Gladius',        maxMs:700},
  ]},
  { char:"Marisa", name:"Drive Rush Gladius ender", diff:2, dmg:"~3600", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                          maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Gladius',        maxMs:450},
  ]},
  { char:"Marisa", name:"Armor approach combo", diff:3, dmg:"~4400", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'236',btn:'HP',label:'236HP Gladius',        maxMs:500},
    {dir:'214',btn:'HP',label:'214HP Quadriga',       maxMs:380},
    {btn:'HK',label:'st.HK finisher',                 minMs:80, maxMs:260},
  ]},
];
