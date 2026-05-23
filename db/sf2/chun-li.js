export default [
  { char:"Chun-Li", name:"Kikoken punish", diff:1, dmg:"—", steps:[
    {btn:'MP', label:'s.MP'},
    {dir:'236',btn:'HP',label:'Kikoken',         maxMs:500},
  ]},
  { char:"Chun-Li", name:"Spinning Bird Kick", diff:2, dmg:"—", steps:[
    {btn:'MK',  label:'cr.MK'},
    {dir:'2',   label:'charge d', hold:true},
    {dir:'8',   btn:'MK', label:'Spinning Bird Kick', maxMs:600},
  ]},
  { char:"Chun-Li", name:"Hazanshu combo", diff:2, dmg:"—", steps:[
    {btn:'MP',  label:'s.MP'},
    {btn:'MK',  label:'s.MK',                    maxMs:700},
    {dir:'214', btn:'HK', label:'Hazanshu',       maxMs:500},
  ]},
];
