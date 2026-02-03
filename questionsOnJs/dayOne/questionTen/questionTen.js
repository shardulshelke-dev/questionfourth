//Write a callback: Pass a function to another function that logs a message after 1 second using setTimeout.

function sayHi(name,callback){
    console.log("hii ",name)
    callback()
}
function sayBy(){
    setTimeout(() => {
        console.log("Bye!")
    }, 1000);
}
sayHi("shardul",sayBy)