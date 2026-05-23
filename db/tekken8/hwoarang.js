export default [
  { char:"Hwoarang", name:"RFF d+3,4 low-high", diff:2, dmg:"—", steps:[
    {dir:'d',btn:'3',label:'d+3 (low sweep)',maxMs:700},
    {btn:'4',label:'4 (high kick)',maxMs:600}
  ]},
  { char:"Hwoarang", name:"LFS 4~3 flamingo rush", diff:3, dmg:"—", steps:[
    {btn:'4',label:'4 (LFS kick)',maxMs:400},
    {btn:'3',label:'~3 (cancel into flamingo)',maxMs:350}
  ]},
  { char:"Hwoarang", name:"Flamingo transition b+3", diff:2, dmg:"—", steps:[
    {dir:'b',btn:'3',label:'b+3 (into LFS stance)',maxMs:600},
    {btn:'4',label:'4 (LFS followup)',maxMs:550}
  ]},
];
