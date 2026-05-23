export default [
  { char:"Dee Jay", name:"Charge Machine Gun Upper", diff:2, dmg:"~2600", steps:[
    {dir:'4',label:'hold back',hold:true},
    {btn:'MP',label:'cr.MP'},
    {dir:'6',btn:'HP',label:'46HP Machinegun Upper', maxMs:600},
  ]},
  { char:"Dee Jay", name:"Dread Kick anti-air", diff:2, dmg:"~2200", steps:[
    {dir:'2',label:'hold down',hold:true},
    {btn:'HK',label:'st.HK'},
    {dir:'8',btn:'MK',label:'28MK Dread Kick',       maxMs:600},
  ]},
  { char:"Dee Jay", name:"Charge combo into Dread Kick", diff:3, dmg:"~3500", steps:[
    {dir:'4',label:'hold back',hold:true},
    {btn:'MP',label:'cr.MP'},
    {dir:'6',btn:'HP',label:'46HP Machinegun Upper',  maxMs:600},
    {dir:'2',label:'hold down',hold:true},
    {dir:'8',btn:'HK',label:'28HK Dread Kick',        minMs:80, maxMs:320},
  ]},
];
