export default [
  { char:"Ed", name:"Psycho Knuckle confirm", diff:1, dmg:"~2100", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MP',label:'st.MP',                          maxMs:700},
    {dir:'236',btn:'HP',label:'236HP Psycho Knuckle',maxMs:500},
  ]},
  { char:"Ed", name:"Charge Flicker combo", diff:2, dmg:"~2800", steps:[
    {dir:'4',label:'hold back',hold:true},
    {btn:'MP',label:'cr.MP'},
    {dir:'6',btn:'HP',label:'46HP Psycho Flicker',   maxMs:600},
    {dir:'236',btn:'HP',label:'236HP Psycho Knuckle',maxMs:400},
  ]},
  { char:"Ed", name:"Rekka into upper", diff:3, dmg:"~3900", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'236',btn:'HP',label:'236HP Psycho Knuckle 1',maxMs:500},
    {dir:'236',btn:'HP',label:'236HP Knuckle follow-up',maxMs:380},
    {dir:'623',btn:'HP',label:'623HP Psycho Upper',    minMs:80, maxMs:280},
  ]},
];
