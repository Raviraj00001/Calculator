alert("Welcome to calculator");
let input=document.getElementById('inputBox');
let buttons=document.querySelectorAll('button');
let string="";
let arr=Array.from(buttons);
// arr ke andr sara buttons store ho gya
arr.forEach(button=>{
    //method
    button.addEventListener('click',(e)=>{
        if(e.target.innerHTML =='='){
            string=eval(string);
            //eval ek js inbuilt evaluation krne wala hai ye string ko number mein convert krta hai-+
            input.value=string;
        }
        else if(e.target.innerHTML=='AC'){
            string="";
            input.value=string;
        }
        else if(e.target.innerHTML=='DEL'){
             string=string.substring(0,string.length-1);
             input.value=string;
        }
        else{
            string+=e.target.innerHTML;
            input.value=string;
        }
        
    })
})