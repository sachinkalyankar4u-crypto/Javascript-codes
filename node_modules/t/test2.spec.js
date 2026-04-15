
test('test1',async({page})=>{

    await page.goto('https://www.amazon.in', {waitUntil: 'domcontentloaded'});

     await page.waitForSelector('a[href*="/"]');

    const links=await page.$$('a[href*="/"]')


    console.log('Total links found:', links.length);    
   for(let i=0; i<3; i++){
    let url;

    let a= await links[i].getAttribute('href')

    if(a.startsWith('http')){
        url=a

    }  else{
                url = 'https://www.amazon.in' + a
           }
    
    const context = page.context()
    const newTab= await context.newPage()

    await newTab.goto(url, {timeout:15000   })

    await newTab.screenshot({

       path: `screenshots/test2_${i+1}.png`,

       fullPage:true
       })
      
        await newTab.close()
    }

})



