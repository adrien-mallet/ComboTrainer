export default [
  { char:"Jamie", name:"Rekka confirm", diff:1, dmg:"~2100", steps:[
    {btn:'MP',label:'cr.MP'},
    {dir:'236',btn:'MP',label:'236MP Rekka 1',   maxMs:700},
    {dir:'236',btn:'MP',label:'236MP Rekka 2',   maxMs:500},
  ]},
  { char:"Jamie", name:"Drive Rush rekka", diff:2, dmg:"~3200", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'st.HP',                     maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Rekka 1',   maxMs:450},
    {dir:'236',btn:'HP',label:'236HP Rekka 2',   maxMs:400},
  ]},
  { char:"Jamie", name:"Corner drunk bnb", diff:3, dmg:"~4000", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MK',label:'st.MK',                           maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Rekka 1',         maxMs:400},
    {dir:'236',btn:'HP',label:'236HP Rekka 2',         maxMs:350},
    {dir:'236',btn:'HP',label:'236HP Rekka 3 finisher',minMs:80, maxMs:280},
  ]},
];
