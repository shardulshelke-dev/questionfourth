const url ='https://dummyjson.com/products/1'
let btn = document.getElementById("btn");
let para = document.getElementById("para");

let getData = (async () => {
    let response = await fetch(url);
    console.log(response)
    let data = await response.json();
    console.log(data)
    para.innerText = data.description

})
console.log(para)
btn.addEventListener("click",getData());