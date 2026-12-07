const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert'),acorn=require('acorn');
for(const file of ['Chart.bundle.js','Chart.bundle.min.js']){
 const text=fs.readFileSync(path.join(__dirname,'../source/dist',file),'utf8');
 acorn.parse(text,{ecmaVersion:5});
 const context=vm.createContext({console},{codeGeneration:{strings:false,wasm:false}});
 vm.runInContext('this.self=this; this.globalThis=undefined; this.Symbol=undefined; this.Promise=undefined; this.Map=undefined; this.Set=undefined; this.WeakMap=undefined; Object.assign=undefined; Array.from=undefined; Array.prototype.find=undefined; String.prototype.includes=undefined;',context);
 vm.runInContext(text,context);
 vm.runInContext("var a=new Chart._adapters._date(); if(a.format(a.parse('29.02.2024','DD.MM.YYYY'),'YYYY-MM-DD')!=='2024-02-29')throw Error('parse'); if(a._create('2024-02-29').locale('tr').format('MMMM')!=='Şubat')throw Error('locale');",context);
 assert(text.includes('2.31.0')); console.log(file+': ES5 parse, no eval/Function, missing modern APIs, embedded version and Turkish date PASS');
}
