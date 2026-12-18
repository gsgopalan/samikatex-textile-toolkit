import * as g from '../core/gsm.js';
const d=(label,unit='m')=>({label,unit});
const L=d('Length'),W=d('Width'),G=d('Fabric GSM','g/m²'),K=d('Weight','kg'),M=d('Weight','g'),A=d('Area','m²'),Q=d('Quantity','pieces');
const tools=[
['GSM from dimensions and weight',[M,L,W],g.gsmFromDimensions,'g/m²','grams / (length × width)'],
['GSM from sample area and weight',[M,A],g.gsmFromArea,'g/m²','grams / area'],
['Weight from GSM',[L,W,G],g.weightKg,'kg','length × width × GSM / 1000'],
['Length from weight',[K,W,G],g.lengthM,'m','kg × 1000 / (width × GSM)'],
['Width from weight',[K,L,G],g.widthM,'m','kg × 1000 / (length × GSM)'],
['Total finished weight',[L,W,G,Q],g.totalWeightKg,'kg','piece weight × quantity'],
['Quantity from available weight',[K,L,W,G],g.quantityFromWeight,'pieces','floor(available kg / piece kg)'],
['Weighted average GSM',[d('Zone 1 area','m²'),d('Zone 1 GSM','g/m²'),d('Zone 2 area','m²'),d('Zone 2 GSM','g/m²')],(a,b,c,e)=>g.weightedGsm([{areaM2:a,gsm:b},{areaM2:c,gsm:e}]),'g/m²','sum(area × GSM) / sum(area)']
];
const units={'m':[['m',1],['cm',0.01],['in',0.0254],['mm',0.001]],'m²':[['m²',1],['cm²',0.0001],['in²',0.00064516],['mm²',0.000001]],'kg':[['kg',1],['g',0.001],['t',1000]],'g':[['g',1],['kg',1000],['t',1000000]],'g/m²':[['g/m²',1]],'pieces':[['pieces',1]]};
const root=document.querySelector('#tools');
const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
tools.forEach(([name,fields,fn,unit,formula],i)=>{
 const section=el('section');section.className='tool';section.append(el('h2','OTT-01-0'+(i+1)+' — '+name),el('p','Formula: '+formula));
 const form=el('form'),inputs=[];
 const addField=({label,unit})=>{const lab=el('label',label);const input=el('input');input.type='number';input.step='any';input.required=true;input.setAttribute('aria-label',label);const select=el('select');select.setAttribute('aria-label',label+' unit');for(const [name,factor] of units[unit]){const option=el('option',name);option.value=String(factor);select.append(option);}lab.append(input);form.insertBefore(lab,form.querySelector('button'));form.insertBefore(select,form.querySelector('button'));inputs.push({input,select,lab});};fields.forEach(addField);
 if(i===7){const add=el('button','Add zone');add.type='button';add.addEventListener('click',()=>{const count=inputs.length/2+1;out.textContent='';addField(d('Zone '+count+' area','m²'));addField(d('Zone '+count+' GSM','g/m²'));});form.append(add);}
 const calc=el('button','Calculate');calc.type='submit';const reset=el('button','Reset');reset.type='reset';const out=el('output');out.setAttribute('aria-live','polite');
 const outputUnit=el('select');outputUnit.setAttribute('aria-label','Result unit');for(const [name,factor] of units[unit]){const option=el('option',name);option.value=String(factor);outputUnit.append(option);}const copy=el('button','Copy result');copy.type='button';copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(out.textContent);}catch{out.textContent+=' (Copy unavailable; select text manually.)';}});const print=el('button','Print');print.type='button';print.addEventListener('click',()=>window.print());const save=el('button','Export CSV');save.type='button';save.addEventListener('click',()=>{if(!out.textContent)return;const csv='Utility,Result\n"'+name+'","'+out.textContent.replaceAll('"','""')+'"\n';const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=el('a');a.href=url;a.download='textile-result.csv';a.click();URL.revokeObjectURL(url);});form.append(outputUnit,calc,reset,copy,print,save,out);form.addEventListener('submit',e=>{e.preventDefault();try{out.textContent=new Intl.NumberFormat(undefined,{maximumSignificantDigits:10}).format((i===7?g.weightedGsm(inputs.filter((_,j)=>j%2===0).map((n,j)=>({areaM2:n.input.valueAsNumber*Number(n.select.value),gsm:inputs[j*2+1].input.valueAsNumber*Number(inputs[j*2+1].select.value)}))):fn(...inputs.map(n=>n.input.valueAsNumber*Number(n.select.value))))/Number(outputUnit.value))+' '+outputUnit.selectedOptions[0].textContent;}catch(err){out.textContent=err.message;}});
 form.addEventListener('input',()=>out.textContent='');form.addEventListener('change',()=>out.textContent='');form.addEventListener('reset',()=>{out.textContent='';if(i===7){for(const n of inputs.splice(4)){n.lab.remove();n.select.remove();}}});section.append(form);root.append(section);
});
document.querySelector('#search').addEventListener('input',e=>{for(const section of root.children)section.hidden=!section.querySelector('h2').textContent.toLowerCase().includes(e.target.value.toLowerCase());});
