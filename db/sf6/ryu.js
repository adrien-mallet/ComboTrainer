export default [
  { char:"Ryu", name:"BnB confirm", diff:1, dmg:"~2200", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                        maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Hadoken',       maxMs:500},
  ]},
  { char:"Ryu", name:"Drive Rush punish", diff:2, dmg:"~3500", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                         maxMs:600},
    {dir:'623',btn:'HP',label:'623HP Shoryuken',     maxMs:400},
  ]},
];
