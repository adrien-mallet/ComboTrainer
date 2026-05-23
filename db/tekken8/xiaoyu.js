export default [
  { char:"Xiaoyu", name:"AOP stance d+1+2", diff:3, dmg:"—", steps:[
    {dir:'d',btn:'1',label:'d+1+2 (AOP stance entry)',maxMs:400},
    {btn:'2',label:'2 (AOP launcher)',maxMs:350}
  ]},
  { char:"Xiaoyu", name:"BT mix-up 1+2", diff:2, dmg:"—", steps:[
    {dir:'b',btn:'1',label:'b+1+2 (BT transition)',maxMs:600},
    {btn:'3',label:'3 (BT kick)',maxMs:550}
  ]},
  { char:"Xiaoyu", name:"d+1+2 into oki", diff:2, dmg:"—", steps:[
    {dir:'d',btn:'1',label:'d+1 low poke',maxMs:700},
    {btn:'2',label:'+2 (simultaneous)',maxMs:650},
    {dir:'df',btn:'3',label:'df+3 oki pressure',maxMs:600}
  ]},
];
