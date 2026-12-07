if(window.legacyMode)window.Promise=window.savedPromise;
(async function () {
var results=[], observations={}, Chart=window.Chart;
function check(name, fn){try{fn();results.push({name:name,pass:true});}catch(e){results.push({name:name,pass:false,error:String(e.stack||e)});}}
function equal(a,b){if(a!==b)throw Error(JSON.stringify(a)+' !== '+JSON.stringify(b));}
var A=new Chart._adapters._date(), t=new Date(2024,1,29,12,34,56,789).getTime();
observations.legacy=window.legacyMode===true; observations.moment=A._create(t)._isAMomentObject; observations.locale=A._create(t).locale();
check('bundled adapter and no external moment',function(){equal(A._id,'moment');equal(typeof window.moment,'undefined');});
check('parse/format roundtrip',function(){equal(A.format(A.parse('29.02.2024','DD.MM.YYYY'),'YYYY-MM-DD'),'2024-02-29');});
check('invalid date and non leap year',function(){equal(A.parse('2023-02-29','YYYY-MM-DD'),null); equal(A.parse('invalid','YYYY-MM-DD'),null);});
check('add/diff leap day',function(){equal(A.format(A.add(t,1,'day'),'YYYY-MM-DD'),'2024-03-01');equal(A.diff(A.add(t,3,'day'),t,'day'),3);});
check('startOf/endOf',function(){equal(A.format(A.startOf(t,'month'),'YYYY-MM-DD HH:mm:ss.SSS'),'2024-02-01 00:00:00.000');equal(A.format(A.endOf(t,'month'),'YYYY-MM-DD HH:mm:ss.SSS'),'2024-02-29 23:59:59.999');});
check('ISO week',function(){equal(A.format(A.startOf(t,'isoWeek',1),'YYYY-MM-DD'),'2024-02-26');});
check('prototype pollution regression',function(){Chart.helpers.merge({},JSON.parse('{"__proto__":{"polluted":true}}'));equal({}.polluted,undefined);});
check('default English locale preserved',function(){equal(A._create(t).locale(),'en');});
observations.turkish=A._create(t).locale('tr').format('D MMMM YYYY dddd');
check('Turkish locale',function(){equal(observations.turkish,'29 Şubat 2024 Perşembe');});
Chart.platform.disableCSSInjection = new URLSearchParams(location.search).get('css')!=='default';
var types=['line','bar','horizontalBar','pie','doughnut','polarArea','radar','scatter','bubble'];
types.forEach(function(type){check(type+' render/update/tooltip/destroy',function(){
var canvas=document.createElement('canvas');canvas.width=600;canvas.height=300;document.body.appendChild(canvas);
var points=(type==='scatter'||type==='bubble')?[{x:1,y:2,r:5},{x:2,y:3,r:6}]:[2,3,4];
var chart=new Chart(canvas,{type:type,data:{labels:['A','B','C'],datasets:[{label:'test',data:points,backgroundColor:'#147d92'}]},options:{responsive:false,animation:false}});
equal(chart.getDatasetMeta(0).data.length,points.length);
var pixels=canvas.getContext('2d').getImageData(0,0,600,300).data; if(!pixels.some(function(v,i){return i%4===3&&v>0;}))throw Error('empty canvas');
chart.tooltip._active=[chart.getDatasetMeta(0).data[0]];chart.tooltip.update(true);chart.tooltip.transition(1);chart.draw(); if(!chart.tooltip._model.body.length)throw Error('tooltip empty');
chart.data.datasets[0].data[0]=(typeof points[0]==='number')?7:{x:1,y:7,r:5};chart.update(0); var id=chart.id;chart.destroy();equal(Chart.instances[id],undefined);canvas.remove();
});});
check('time axis render, Turkish ticks and tooltip',function(){var c=document.createElement('canvas');c.width=600;c.height=300;document.body.appendChild(c);
var chart=new Chart(c,{type:'line',data:{datasets:[{label:'tarih',data:[{x:'2024-02-28',y:1},{x:'2024-02-29',y:2},{x:'2024-03-01',y:3}]}]},options:{responsive:false,animation:false,scales:{xAxes:[{type:'time',time:{parser:'YYYY-MM-DD',unit:'day',tooltipFormat:'DD.MM.YYYY'},ticks:{callback:function(v,i,values){return A._create(values[i].value).locale('tr').format('D MMMM');}}}]}}});
var scale=chart.scales['x-axis-0'];equal(scale._timestamps.datasets[0].length,3); if(!scale.ticks.some(function(v){return String(v).indexOf('Şubat')!==-1;}))throw Error('Turkish tick missing'); if(scale.getLabelForIndex(1,0).indexOf('29.02.2024')===-1)throw Error('time tooltip wrong');chart.destroy();c.remove();});
await new Promise(function(r){setTimeout(r,100);});
observations.cssDefault=new URLSearchParams(location.search).get('css')==='default'; observations.csp=window.violations||[];
var report={bundle:new URLSearchParams(location.search).get('bundle'),userAgent:navigator.userAgent,results:results,observations:observations};
document.getElementById('result').textContent=JSON.stringify(report,null,2);
await fetch('/result',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(report)});
})();
