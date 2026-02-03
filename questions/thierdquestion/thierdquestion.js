const userName = "shardulshlke2008";
const password = "123456"
let inputUser = document.querySelector("#input-one");
let passwordUser = document.querySelector("#input-two");
let inputUserErr = document.querySelector(".div-err-one");
let userpasswordErr = document.querySelector(".div-err-two");
let button = document.querySelector(".btn-one")
function checkEmpty(){
  if(inputUser.value===""){
    inputUserErr.style.display = "block"
      return
  }
  if(passwordUser.value===""){
    userpasswordErr.style.display = "block";
    return
  }
}
inputUser.addEventListener("input",()=>{
inputUserErr.style.display = "none"
})
passwordUser.addEventListener("input",()=>{
    userpasswordErr.style.display = "none"
})
function checkUsername(){
    if(inputUser.value===userName || passwordUser.value===password){
         alert("welcome to the website")
    }else{
        alert("Wrong password")
    }
}


button.addEventListener("click",()=>checkEmpty())
button.addEventListener("click",()=>checkUsername())