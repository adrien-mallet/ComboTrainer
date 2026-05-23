export default [
  { char:"Juri", name:"Fuhajin confirm", diff:1, dmg:"~2100", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MK',label:'st.MK',                       maxMs:700},
    {dir:'236',btn:'MK',label:'236MK Fuhajin',     maxMs:500},
  ]},
  { char:"Juri", name:"Saihasho punish", diff:2, dmg:"~3100", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'214',btn:'HP',label:'214HP Saihasho',    maxMs:600},
    {dir:'236',btn:'HK',label:'236HK Fuhajin HK',  maxMs:400},
  ]},
  { char:"Juri", name:"Drive Rush Fuhajin loop", diff:3, dmg:"~4100", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                       maxMs:600},
    {dir:'236',btn:'HK',label:'236HK Fuhajin',     maxMs:380},
    {dir:'214',btn:'HP',label:'214HP Saihasho OD', minMs:80, maxMs:260},
  ]},
];
