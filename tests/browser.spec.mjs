import {test,expect} from '@playwright/test';
test('eight calculators render and metric calculation works',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 await expect(page.locator('.tool')).toHaveCount(8);
 const first=page.locator('.tool').first();
 const inputs=first.locator('input');
 await inputs.nth(0).fill('500');await inputs.nth(1).fill('2');await inputs.nth(2).fill('0.5');
 await first.getByRole('button',{name:'Calculate',exact:true}).click();
 await expect(first.locator('output')).toHaveText('500 g/m²');
 await page.locator('#search').fill('weighted');
 await expect(page.locator('.tool:visible')).toHaveCount(1);
 const last=page.locator('.tool').last();
 await last.getByRole('button',{name:'Add zone'}).click();
 await expect(last.locator('input')).toHaveCount(6);
});

test('all eight calculators return expected Indian-unit results',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 const cases=[[[500,2,0.5],'500 g/m²'],[[5,0.01],'500 g/m²'],[[2,1,500],'1 kg'],[[1,1,500],'2 m'],[[1,2,500],'1 m'],[[2,1,500,10],'10 kg'],[[10,2,1,500],'10 pieces'],[[1,400,3,600],'550 g/m²']];
 for(const [i,[values,result]] of cases.entries()){
  const card=page.locator('.tool').nth(i);
  for(const [j,v] of values.entries()) await card.locator('input').nth(j).fill(String(v));
  await card.getByRole('button',{name:'Calculate',exact:true}).click();
  await expect(card.locator('output')).toHaveText(result);
  await card.getByRole('button',{name:'Reset',exact:true}).click();
  await expect(card.locator('output')).toBeEmpty();
 }
});
test('inch and centimetre dimensions normalize correctly',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 const card=page.locator('.tool').first();
 await card.getByRole('spinbutton',{name:'Weight',exact:true}).fill('129.032');
 await card.getByRole('spinbutton',{name:'Length',exact:true}).fill('20');
 await card.getByRole('combobox',{name:'Length unit',exact:true}).selectOption({label:'in'});
 await card.getByRole('spinbutton',{name:'Width',exact:true}).fill('50.8');
 await card.getByRole('combobox',{name:'Width unit',exact:true}).selectOption({label:'cm'});
 await card.getByRole('button',{name:'Calculate',exact:true}).click();
 await expect(card.locator('output')).toHaveText('500 g/m²');
});

test('weighted zones reset and changed inputs invalidate results',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 const card=page.locator('.tool').last();
 await card.getByRole('button',{name:'Add zone'}).click();
 for(const [i,v] of [1,400,1,500,1,600].entries()) await card.locator('input').nth(i).fill(String(v));
 await card.getByRole('button',{name:'Calculate',exact:true}).click();
 await expect(card.locator('output')).toHaveText('500 g/m²');
 await card.locator('input').first().fill('2');
 await expect(card.locator('output')).toBeEmpty();
 await card.getByRole('button',{name:'Reset',exact:true}).click();
 await expect(card.locator('input')).toHaveCount(4);
 await card.getByRole('button',{name:'Add zone'}).click();
 await expect(card.getByRole('spinbutton',{name:'Zone 3 area',exact:true})).toBeVisible();
});

test('keyboard controls and mobile layout',async({page})=>{
 await page.setViewportSize({width:360,height:800});
 await page.goto('http://127.0.0.1:8000/');
 await page.keyboard.press('Tab');
 await expect(page.locator('#search')).toBeFocused();
 await page.keyboard.type('sample area');
 await expect(page.locator('.tool:visible')).toHaveCount(1);
 await page.keyboard.press('Tab');
 await expect(page.locator('.tool:visible summary')).toBeFocused();
 await page.keyboard.press('Tab');
 await expect(page.locator('.tool:visible').getByRole('spinbutton',{name:'Weight',exact:true})).toBeFocused();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test('automated accessibility scan in light and dark themes',async({page})=>{
 for(const colorScheme of ['light','dark']){
  await page.emulateMedia({colorScheme});
  await page.goto('http://127.0.0.1:8000/');
  await page.addScriptTag({url:'/node_modules/axe-core/axe.min.js'});
  const results=await page.evaluate(async()=>await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));
  expect(results.violations.map(v=>({id:v.id,description:v.description,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
 }
});

test('documentation and CSV export',async({page})=>{
 await page.goto('http://127.0.0.1:8000/');
 await expect(page.locator('.tool details')).toHaveCount(8);
 const card=page.locator('.tool').first();
 await card.locator('summary').click();
 await expect(card.getByText('500 g / (2 m × 0.5 m) = 500 GSM',{exact:true})).toBeVisible();
 for(const [i,v] of [500,2,0.5].entries()) await card.locator('input').nth(i).fill(String(v));
 await card.getByRole('button',{name:'Calculate',exact:true}).click();
 const [download]=await Promise.all([page.waitForEvent('download'),card.getByRole('button',{name:'Export CSV'}).click()]);
 const stream=await download.createReadStream();
 let csv='';for await(const chunk of stream)csv+=chunk.toString();
 expect(csv).toContain('"GSM from dimensions and weight","500 g/m²"');
 await card.locator('input').first().fill('-1');
 await card.getByRole('button',{name:'Calculate',exact:true}).click();
 await expect(card.locator('output')).toContainText('positive');
 await page.evaluate(()=>{window.exportCalls=0;URL.createObjectURL=()=>{window.exportCalls++;return 'blob:test';};});
 await card.getByRole('button',{name:'Export CSV'}).click();
 expect(await page.evaluate(()=>window.exportCalls)).toBe(0);
});

test('copy and print dispatch only intended browser operations',async({page})=>{
 await page.addInitScript(()=>{
  window.copied=[];window.printCalls=0;
  Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>{window.copied.push(text);}}});
  window.print=()=>{window.printCalls++;};
 });
 await page.goto('http://127.0.0.1:8000/');
 const card=page.locator('.tool').first();
 await card.getByRole('button',{name:'Copy result'}).click();
 expect(await page.evaluate(()=>window.copied)).toEqual([]);
 for(const [i,v] of [500,2,0.5].entries())await card.locator('input').nth(i).fill(String(v));
 await card.getByRole('button',{name:'Calculate',exact:true}).click();
 await card.getByRole('button',{name:'Copy result'}).click();
 expect(await page.evaluate(()=>window.copied)).toEqual(['500 g/m²']);
 await card.getByRole('button',{name:'Print',exact:true}).click();
 expect(await page.evaluate(()=>window.printCalls)).toBe(1);
 await card.locator('input').first().fill('600');
 await card.getByRole('button',{name:'Copy result'}).click();
 expect(await page.evaluate(()=>window.copied)).toEqual(['500 g/m²']);
});
test('tablet and desktop layout fits viewport',async({page})=>{
 for(const width of [768,1024,1440]){
  await page.setViewportSize({width,height:900});
  await page.goto('http://127.0.0.1:8000/');
  await expect(page.locator('.tool')).toHaveCount(8);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
 }
});

test('security policy blocks inline script execution',async({page})=>{await page.goto('http://127.0.0.1:8000/'); await page.evaluate(()=>{const script=document.createElement('script');script.textContent='window.inlineExecuted=true';document.head.append(script);});expect(await page.evaluate(()=>window.inlineExecuted)).toBeUndefined();});
