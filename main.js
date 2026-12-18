  let form = document.getElementById('form')
   
     let usd = null
    
     
       form[0].addEventListener('input',()=>{
          form[1].value = Number(form[0].value) * usd
     
        })
    
    
    
  fetch('https://cbu.uz/uz/arkhiv-kursov-valyut/json/')
.then((data)=>{
          return data.json()
})
.then((getData)=>{
   usd = getData[0].Rate
    
})
    






















