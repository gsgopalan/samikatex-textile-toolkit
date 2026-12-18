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
const root=document.querySelector('#tools');
const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
tools.forEach(([name,fields,fn,unit,formula],i)=>{
 const section=el('section');section.className='tool';section.append(el('h2','OTT-01-0'+(i+1)+' — '+name),el('p','Formula: '+formula));
 const form=el('form'),inputs=[];
 fields.forEach(({label,unit})=>{const lab=el('label',label+' ('+unit+')');const input=el('input');input.type='number';input.step='any';input.required=true;lab.append(input);form.append(lab);inputs.push(input);});
 const calc=el('button','Calculate');calc.type='submit';const reset=el('button','Reset');reset.type='reset';const out=el('output');out.setAttribute('aria-live','polite');
 form.append(calc,reset,out);form.addEventListener('submit',e=>{e.preventDefault();try{out.textContent=new Intl.NumberFormat(undefined,{maximumSignificantDigits:10}).format(fn(...inputs.map(n=>n.valueAsNumber)))+' '+unit;}catch(err){out.textContent=err.message;}});
 form.addEventListener('reset',()=>out.textContent='');section.append(form);root.append(section);
});
document.querySelector('#search').addEventListener('input',e=>{for(const section of root.children)section.hidden=!section.querySelector('h2').textContent.toLowerCase().includes(e.target.value.toLowerCase());});
