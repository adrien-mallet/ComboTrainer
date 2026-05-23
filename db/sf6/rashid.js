export default [
  { char:"Rashid", name:"Rolling Assault confirm", diff:1, dmg:"~2000", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MK',label:'st.MK',                          maxMs:700},
    {dir:'236',btn:'MK',label:'236MK Rolling Assault',maxMs:500},
  ]},
  { char:"Rashid", name:"Whirlwind into Assault", diff:2, dmg:"~2800", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'214',btn:'LK',label:'214LK Whirlwind Shot', maxMs:600},
    {dir:'236',btn:'HK',label:'236HK Rolling Assault',maxMs:400},
  ]},
  { char:"Rashid", name:"Drive Rush twister combo", diff:3, dmg:"~3700", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                          maxMs:600},
    {dir:'214',btn:'HK',label:'214HK Whirlwind Shot', maxMs:400},
    {dir:'236',btn:'HK',label:'236HK Rolling Assault',minMs:80, maxMs:300},
  ]},
];
