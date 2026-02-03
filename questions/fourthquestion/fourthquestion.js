let listInput = document.querySelector("#inputOne");
let btn = document.querySelector("#btnOne");
let list = document.querySelector("#ulList")
listInput.addEventListener("input",()=>{

})
btn.addEventListener("click",()=>{
    let inputvalue = listInput.value;
    let li = document.createElement("li");
    li.textContent = inputvalue;
    list.append(li);
    
})
