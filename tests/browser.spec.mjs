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
