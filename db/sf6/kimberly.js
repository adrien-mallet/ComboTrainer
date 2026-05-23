export default [
  { char:"Kimberly", name:"Sprint into Bushin", diff:1, dmg:"~2000", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MK',label:'st.MK',                          maxMs:700},
    {dir:'236',btn:'HP',label:'236HP Bushin Senpukyaku',maxMs:500},
  ]},
  { char:"Kimberly", name:"f+HP sprint cancel", diff:2, dmg:"~2900", steps:[
    {dir:'6',btn:'HP',label:'f+HP sprint overhead'},
    {btn:'HP',label:'cr.HP',                          maxMs:600},
    {dir:'214',btn:'HK',label:'214HK Bushin Flip',    maxMs:400},
  ]},
  { char:"Kimberly", name:"Drive Rush sprint DP", diff:3, dmg:"~3800", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'st.HP',                          maxMs:600},
    {dir:'6',btn:'HP',label:'f+HP sprint follow-up',  maxMs:380},
    {dir:'623',btn:'HP',label:'623HP Senpukyaku DP',  minMs:80, maxMs:280},
  ]},
];
