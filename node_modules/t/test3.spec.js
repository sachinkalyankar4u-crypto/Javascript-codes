const {test, expect} = require ('@playwright/test')

test('test1', async({page})=>{
  
  await page.goto('https://www.amazon.in', {timeout:40000})
  
 await page.waitForSelector("a[href*='/']")

  
  const links = await page.$$("a[href*='/']")               
  
  console.log(links.length)
  
  for (let i=0; i<3; i++){
     let a;
    let url = await links[i].getAttribute('href')
   
    if (url.startsWith('http')){
      a = url
    }
    else{
      a = 'https://www.amazon.in'+ url
      

    }
    
  
 
  
  const context = page.context()
  
  const newTab = await context.newPage()

  await newTab.goto(a, {timeout:15000})
  
  await newTab.screenshot({
    
          path: `screenshots/test1_${i+1}.png`,
           fullPage:true
    
     })
await newTab.close()  
   }
  
})