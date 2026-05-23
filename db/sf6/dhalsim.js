export default [
  { char:"Dhalsim", name:"Yoga Fire zoning", diff:1, dmg:"~1400", steps:[
    {dir:'236',btn:'HP',label:'236HP Yoga Fire'},
    {dir:'236',btn:'MP',label:'236MP Yoga Fire',   maxMs:900},
  ]},
  { char:"Dhalsim", name:"Yoga Flame punish", diff:2, dmg:"~2600", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'214',btn:'HP',label:'214HP Yoga Flame',  maxMs:600},
  ]},
  { char:"Dhalsim", name:"Teleport confirm", diff:3, dmg:"~3000", steps:[
    {dir:'236',btn:'HP',label:'236HP Yoga Fire'},
    {dir:'214',btn:'PPP',label:'214PPP Yoga Teleport',maxMs:500},
    {btn:'HP',label:'cr.HP',                          maxMs:380},
    {dir:'214',btn:'HP',label:'214HP Yoga Flame',     minMs:80, maxMs:280},
  ]},
];
