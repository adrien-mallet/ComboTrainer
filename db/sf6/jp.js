export default [
  { char:"JP", name:"Departure zoning", diff:1, dmg:"~1800", steps:[
    {dir:'214',btn:'HP',label:'214HP Departure'},
    {dir:'236',btn:'HP',label:'236HP Stallion',      maxMs:900},
  ]},
  { char:"JP", name:"Stallion confirm", diff:2, dmg:"~2700", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                         maxMs:700},
    {dir:'236',btn:'HP',label:'236HP Stallion',      maxMs:500},
  ]},
  { char:"JP", name:"Drive Rush teleport punish", diff:3, dmg:"~3800", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                         maxMs:600},
    {dir:'214',btn:'HP',label:'214HP Departure',     maxMs:400},
    {dir:'236',btn:'HP',label:'236HP Stallion OD',   minMs:80, maxMs:280},
  ]},
];
