let buttton1 = document.querySelector("#btn1");
let buttton2 = document.querySelector("#btn2");
let para = document.querySelector(".head");
let count =1;
para.textContent = count;
buttton1.addEventListener("click",()=>{
     count--
     para.textContent = count;
     upadateColor()
})
buttton2.addEventListener("click",()=>{
    count++
    para.textContent = count
    upadateColor()
})
function upadateColor(){
  if(count<=0){
    para.style.color = "red"
}else{
    para.style.color = "black"
}  
}
