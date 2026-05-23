export default [
  { char:"Lily", name:"Condor Dive confirm", diff:1, dmg:"~1900", steps:[
    {btn:'MP',label:'cr.MP'},
    {btn:'MK',label:'st.MK',                       maxMs:700},
    {dir:'214',btn:'LK',label:'214LK Condor Dive', maxMs:500},
  ]},
  { char:"Lily", name:"Tomahawk Buster launcher", diff:2, dmg:"~2800", steps:[
    {btn:'HP',label:'cr.HP'},
    {dir:'236',btn:'HP',label:'236HP Tomahawk Buster',maxMs:600},
    {dir:'214',btn:'HK',label:'214HK Condor Dive',    maxMs:400},
  ]},
  { char:"Lily", name:"Drive Rush wind charge", diff:3, dmg:"~3600", steps:[
    {dir:'66',label:'Drive Rush'},
    {btn:'HP',label:'cr.HP',                          maxMs:600},
    {dir:'236',btn:'MP',label:'236MP Tomahawk Buster',maxMs:400},
    {dir:'214',btn:'HK',label:'214HK Condor Dive',    minMs:80, maxMs:280},
  ]},
];
