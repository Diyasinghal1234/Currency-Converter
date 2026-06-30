const BASE_URL="https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_VZmKkvJRLwwdMhXLstyBOui1nFjwC3FaqLtiYI9l";
/*all currencies are not available in this api , available countries are 
EUR, USD, JPY, BGN, CZK, DKK, GBP, HUF, PLN, RON, SEK, CHF,
ISK, NOK, HRK, RUB, TRY, AUD, BRL, CAD, CNY, HKD, IDR, ILS,
INR, KRW, MXN, MYR, NZD, PHP, SGD, THB, ZAR
*/
/*const CurrencyExchange=async()=>{
    console.log("getting data.....");
    let response=await fetch(BASE_URL);//get request
    console.log(response);//JSON format//jo humare pas response aa rha hai vo JSON format me hai nn ki AJAX me
}*/
const DropDown=document.querySelectorAll(".dropdown select");
const Button=document.querySelector("form button");
const fromCurr=document.querySelector(".from select");
const toCurr=document.querySelector(".to select");
const Msg=document.querySelector(".msg");

for(code in countryList){
    console.log(code,countryList[code]);
}
for(let select of DropDown){
    for(currCode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        if(select.name=="from" && currCode=="USD"){
            newOption.selected="selected";
        }
        else if(select.name=="to" && currCode=="INR"){
            newOption.selected="selected";
        }
        select.append(newOption);
    }
    select.addEventListener("change",(evt)=>{
        UpdateFlag(evt.target);
    });
}
const UpdateExchangerate=async ()=>{
    let amount=document.querySelector(".amount input");
    let amtVal=amount.value;
    if(amtVal==""||amtVal<1){
        amtVal=1;
        amount.value="1";
    }
    //console.log(amtVal);
    //console.log(fromCurr.value,toCurr.value);
    const from = fromCurr.value.toUpperCase(); // make sure uppercase
    const to = toCurr.value.toUpperCase();
    const URL = `${BASE_URL}&base_currency=${from}&currencies=${to}`;
    let response=await fetch(URL);
    let data=await response.json();
    let rate=data.data[to];
    console.log(response);
    console.log(data);
    console.log(rate);
    let finalamount=amtVal*rate;
    Msg.innerText=`${amtVal}${fromCurr.value}=${finalamount}${toCurr.value}`;
}
const UpdateFlag=(element)=>{
    let currCode=element.value;
    //console.log(currCode);
    let countryCode=countryList[currCode];
    let newSrc=`https://flagsapi.com/${countryCode}/flat/64.png`;
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;
}
Button.addEventListener("click",(evt)=>{
    evt.preventDefault();
    UpdateExchangerate();
});
window.addEventListener("load",()=>{
    UpdateExchangerate();
})