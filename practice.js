let Pin = "123321";
let balance = 1000;
let iscardInsert = false;

function cardInsert(){
    iscardInsert = true;
}
function checkPin(pin){
    let pinstring = String(pin)
    if(pinstring === Pin){
       
    return "verify"   
    }else{
        return "unverify";
    }
    
}
function checkBalance(bal){
    if(balance < bal){
        return "Balance Unavailable";
    }else{
        return "Balance Available"
    }
}
function despenseMoney(amm){
   balance = balance - amm  ;
   return `desepense ${amm}rs`
}
function cardExit(){
    iscardInsert = false
}
function resete(amm,pin){
  let checkP = checkPin(pin);
  let checkB = checkBalance(amm);
  let dispense = despenseMoney(amm);
  let withdraw = "withdraw "+amm;
  console.log(`${checkP} \n ${checkB} \n ${dispense} \n ${withdraw} \n Remain:${balance}`)
}
function withdrow(amm,pin){
    cardInsert();
    checkPin(pin);
    checkBalance(amm);
    resete(amm,pin)
    cardExit();
}
withdrow(100,123321);