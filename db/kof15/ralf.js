export default [
  { char:"Ralf", name:"Vulcan Punch charge", diff:2, dmg:"~260", steps:[
    {dir:'4', label:'charge back', hold:true},
    {dir:'6', btn:'C', label:'46C Vulcan Punch',                 maxMs:700},
  ]},
  { char:"Ralf", name:"Galactica Phantom BnB", diff:2, dmg:"~350", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'623', btn:'C', label:'623C Galactica Phantom',         maxMs:500},
  ]},
  { char:"Ralf", name:"Charge into super", diff:3, dmg:"~420", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'4', label:'charge back', hold:true},
    {dir:'6', btn:'C', label:'46C Vulcan Punch',    minMs:80,    maxMs:450},
    {dir:'623', btn:'C', label:'623C Galactica Phantom', minMs:80, maxMs:350},
  ]},
];
