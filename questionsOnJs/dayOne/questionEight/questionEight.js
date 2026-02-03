//Use DOM: Change the text of an existing <p id="text"> element to "Updated".

let input = document.querySelector("#input1");
let para = document.querySelector("#para1");

input.addEventListener("input",()=>{
    let a = input.value;
    para.innerText = a;
})