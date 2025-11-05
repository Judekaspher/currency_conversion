function Convert(){
let GBP=1;
let USD=1.30;
let EUR=1.13;
let BRI=7.03;
let JPY=199.65;
let TRY=54.83;

let amount=document.getElementById("input").value;
let camount;
let convert;
let convertamount;
let  convertmoney;
let currentcurrency=document.getElementById("currentcurrency").value;
let convertcurrency=document.getElementById("convertcurrency").value;
let display1=document.getElementById("displayamount");
display1.innerHTML=amount;
let display2=document.getElementById("bankfee");
let display3=document.getElementById("displayconvertAmount");

if(currentcurrency === "GBP"){
    convert=amount/GBP;
    currencyConvert(convert); 
    
}
else if(currentcurrency=== "USD"){
    convert=amount/USD;
    currencyConvert(convert); 
    
}
else if(currentcurrency==="EUR"){
    convert=amount/EUR;
    currencyConvert(convert);   
}
else if(currentcurrency==="BRI"){
    convert=amount/BRI;
    currencyConvert(convert);   
    
}
else if(currentcurrency==="JPY"){
    convert=amount/JPY;
    currencyConvert(convert);   
    
}
else if(currentcurrency==="TRY"){
    convert=amount/TRY;
    currencyConvert(convert); 
   
      
}
else{
    console.log("Invalit")
}  

    function currencyConvert(){
    if(300<=convert && convert<=5000){
        if(convert<=500){
            camount=convert*3.5/100;
            convertamount=convert-camount;  
            display2.innerHTML=camount.toFixed(3)+"£";  
            convertAmount(convertamount)  
        }
        else if(convert<=1500){
            camount=convert*2.7/100;
            convertamount=convert-camount;   
              display2.innerHTML=camount.toFixed(3)+"£";   
             convertAmount(convertamount)  
        }
          else if(convert<=2500){
            camount=convert*2.0/100;
            convertamount=convert-camount;      
             display2.innerHTML=camount.toFixed(3)+"£";    
             convertAmount(convertamount)
        }
          else if(convert<=5000){
            camount=convert*1.5/100;
            convertamount=convert-camount;  
             display2.innerHTML=camount.toFixed(3)+"£";   
            convertAmount(convertamount) 
        }
        
    }
    else{
        display2.innerHTML="invalit";
        convertAmount("lkr") 
    }
    
 }

function convertAmount(){
    if(convertcurrency=== "GBP"){
        convertmoney = convertamount* GBP
        display3.innerHTML=convertmoney.toFixed(3)+ " "+"GBD";
       
    }
    else if(convertcurrency=== "USD"){
        convertmoney = convertamount*USD
       display3.innerHTML=convertmoney.toFixed(3)+ " "+"USD";
    }
    else if(convertcurrency=== "EUR"){
        convertmoney = convertamount*EUR
         display3.innerHTML=convertmoney.toFixed(3)+ " "+"EUR";
        
    }
    else if(convertcurrency=== "BRI"){
        convertmoney = convertamount*BRI
         display3.innerHTML=convertmoney.toFixed(3)+ " "+"BRI";
    }
    else if(convertcurrency=== "JPY"){
        convertmoney = convertamount* JPY
        display3.innerHTML=convertmoney.toFixed(3)+ " "+"JPY";
    }
    else if(convertcurrency=== "TRY"){
        convertmoney = convertamount*TRY
        display3.innerHTML=convertmoney.toFixed(3)+ " "+"TRY";
    }
    else{
        
        display3.innerHTML="invalit";
    }
    
    
}
}