//first task
let storedUsername = "shardul123";
let passWord = "123321"
function userName(callback){
    let username = prompt("Enter your user");
    callback(username)
}
function passwordCheck(callback){
    let password = prompt("Enter your password");
    callback(password)
}
function webEnter(){
    console.log("Welcome to Our Website")
}

userName((user)=>{
    if(user === storedUsername){
        passwordCheck((pass)=>{
            if(pass === passWord){
              webEnter()
            }else{
                console.log("Enter right password")
            }
        })
    }else{
        console.log("Enter right userName")
    }
})

//second task

