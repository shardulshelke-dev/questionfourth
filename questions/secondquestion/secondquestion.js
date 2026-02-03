let button = document.querySelector("#btn1");
let para = document.querySelector("#para1");
let head = document.querySelector("#head1");
let body = document.querySelector("body")
let a = 1;
button.addEventListener("click",()=>{
    switch (a) {
        case 1:
            body.style.backgroundColor="red"
            para.style.color = "white";
            head.style.color = "white"
            a++
            break;
        case 2:
            body.style.backgroundColor="black"
            para.style.color = "white";
            head.style.color = "white"
            a++
            break;
        case 3:
            body.style.backgroundColor="green"
            para.style.color = "white";
            head.style.color = "white"
            a++
            break;
        case 4:
            body.style.backgroundColor="yellow"
            para.style.color = "white";
            head.style.color = "white"
            a++
            break;
        case 5:
            body.style.backgroundColor="blue"
            para.style.color = "white";
            head.style.color = "white"      
            a = 1
            break;    
        default:
            break;
    }
    
})