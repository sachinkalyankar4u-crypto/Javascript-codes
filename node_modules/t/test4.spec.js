

const {test, expect} = require('@playwright/test')
test('test1', async({page})=>{


await page.goto('https://www.amazon.in')
await page.waitForSelector('a[href*="/"]')
const links = await page.$$('a[href*="/"]')

for(let i =0; i<3; i++){
    const a = await links[i].getAttribute('href') 
	let url;
	
	if(a.startsWith('https')){
	url =a
	
	}
	else{
	url = 'https://www.amazon.in'+a
	}
	
	 const context =  page.context()
	
	 const newTab =await  context.newPage()
	
	await newTab.goto(url, {timeout: 150000})
	
	await newTab.screenshot({
	
	path: `screenshots/test4_${i+1}.png`,
	fullPage:  true
	
	})
	
 

}



})