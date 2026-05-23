export default [
  { char:"Zangief", name:"SPD punish", diff:3, dmg:"—", steps:[
    {dir:'360', btn:'LP', label:'Screw Piledriver', maxMs:450},
  ]},
  { char:"Zangief", name:"cr.MP into SPD", diff:3, dmg:"—", steps:[
    {btn:'MP',  label:'cr.MP'},
    {dir:'360', btn:'LP', label:'Screw Piledriver', maxMs:400},
  ]},
  { char:"Zangief", name:"Lariat combo starter", diff:1, dmg:"—", steps:[
    {btn:'HP',  label:'s.HP'},
    {btn:'HP',  label:'Lariat (HP+HK)',             maxMs:800},
  ]},
];
