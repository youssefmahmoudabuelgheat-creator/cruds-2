

let title= document.getElementById('title');
let price= document.getElementById('price');
let taxes= document.getElementById('taxes');
let ads= document.getElementById('ads');
let discount= document.getElementById('discount');
let total= document.getElementById('total');
let count= document.getElementById('count');
let category= document.getElementById('category');
let submit= document.getElementById('submit');

// get the total 
function gettotal(){
     if(price.value != ''){
        let res = (+price.value + +taxes.value + +ads.value) 
        - +discount.value ;
        total.innerHTML = res ;
        total.style.background= '#040'
     }
   }
    // create 
    let data;
    if(localStorage.product != null){
      data=JSON.parse( localStorage.product)
    }else{
   data = [];
    }
 let newdata = {};

   submit.onclick =function (){
   newdata = {
           title:title.value,
           price:price.value,
           taxes:taxes.value,
           ads:ads.value,
           discount:discount.value,
          total:total.innerHTML,
           count:count.value,
           category:category.value,
   }
data.push(newdata)
//save to local strorage
localStorage.setItem ('product',  JSON.stringify(data) )
    console.log(data)
    cleardata()
   }


   //claer data 
   function cleardata(){
    title.value='';
    price.value='';
    taxes.value='';
    ads.value='';
    discount.value='';
    total.innerHTML='';
    count.value='';
    category.value='';
   }
   