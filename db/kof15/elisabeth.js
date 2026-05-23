export default [
  { char:"Elisabeth", name:"Coup de Châtiment BnB", diff:2, dmg:"~270", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'A', label:'214A Coup de Châtiment',         maxMs:500},
  ]},
  { char:"Elisabeth", name:"Coup d'Épée combo", diff:2, dmg:"~290", steps:[
    {btn:'B', label:'cr.B'},
    {btn:'A', label:'cr.A',                                      maxMs:500},
    {btn:'C', label:'cl.C',                          minMs:60,   maxMs:450},
    {dir:'623', btn:'A', label:"623A Coup d'Épée",  minMs:80,    maxMs:400},
  ]},
  { char:"Elisabeth", name:"HCF super finisher", diff:3, dmg:"~400", steps:[
    {btn:'C', label:'cl.C'},
    {dir:'214', btn:'C', label:'214C Coup de Châtiment',         maxMs:450},
    {dir:'41236', btn:'C', label:'41236C Super',    minMs:80,    maxMs:350},
  ]},
];
