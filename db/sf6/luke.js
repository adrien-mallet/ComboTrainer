export default [
  { char:"Luke", name:"BnB into Flash Knuckle", diff:1, dmg:"~2400", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                         maxMs:700},
    {dir:'236',btn:'HP',label:'236HP Flash Knuckle', maxMs:500},
  ]},
  { char:"Luke", name:"Drive Rush pressure", diff:2, dmg:"~3300", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                         maxMs:600},
    {dir:'623',btn:'HP',label:'623HP Rising Uppercut',maxMs:400},
  ]},
  { char:"Luke", name:"OD Flash Knuckle launch", diff:3, dmg:"~4200", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                               maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Flash Knuckle',       maxMs:450},
    {dir:'623',btn:'HP',label:'623HP Rising Uppercut OD',  minMs:80, maxMs:300},
  ]},
];
