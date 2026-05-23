export default [
  { char:"Dhalsim", name:"Yoga Fire combo", diff:1, dmg:"—", steps:[
    {btn:'HP',  label:'s.HP'},
    {dir:'236', btn:'LP', label:'Yoga Fire',      maxMs:700},
  ]},
  { char:"Dhalsim", name:"Yoga Flame punish", diff:2, dmg:"—", steps:[
    {btn:'MP',  label:'cr.MP'},
    {dir:'214', btn:'HP', label:'Yoga Flame',     maxMs:500},
  ]},
  { char:"Dhalsim", name:"Limb into Yoga Fire", diff:2, dmg:"—", steps:[
    {btn:'HP',  label:'s.HP'},
    {btn:'HK',  label:'s.HK',                    maxMs:800},
    {dir:'236', btn:'HP', label:'Yoga Fire HP',   maxMs:500},
  ]},
];
