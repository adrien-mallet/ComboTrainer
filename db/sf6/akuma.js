export default [
  { char:"Akuma", name:"BnB Hadoken confirm", diff:1, dmg:"~2300", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                         maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Hadoken',       maxMs:500},
  ]},
  { char:"Akuma", name:"Shoryuken punish", diff:2, dmg:"~3200", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',     maxMs:550},
    {dir:'236',btn:'HP',label:'236HP Hadoken OD',    maxMs:380},
  ]},
  { char:"Akuma", name:"Shun Goku Satsu super", diff:3, dmg:"~4800", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                              maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Hadoken',            maxMs:450},
    {dir:'236236',btn:'HP',label:'236236HP Shun Goku Satsu',minMs:80,maxMs:300},
  ]},
];
