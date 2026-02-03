let storedUserName = "shardul123";
let storedPassword = 123321;

function getuser(){
   return new Promise((resolve,reject)=>{
    let user = prompt("Enter username");
    if(user){
        resolve(user)
    }else{
        reject("user is not defined")
    }
   })
}
function checkUser(userName){
   return new Promise((resolve,reject)=>{
    if(userName===storedUserName){
        resolve(userName)
    }else{
        reject("Enter right username")
    }
   })
}
function getPassword(){
    return new Promise((resolve,reject)=>{
        let password = prompt("Enter your Password")
        if(password){
            resolve(password)
        }else{
            reject("password is not defined")
        }
    })
}
function checkPassword(pass){
    return new Promise((resolve,reject)=>{
        if(pass==storedPassword){
            resolve(pass)
        }else{
            reject("Enter right passwrod")
        }
    })
}
function enterWeb(){
   console.log("welcome to website")
}
// getuser()
// .then(user=>{
//     return checkUser(user)
// })
// .then(()=>{
//     return getPassword()
// })
// .then(user=>{
//     return checkPassword(user)
// })
// .then(()=>{
//     return enterWeb()
// })
// .catch(err=>{
//     console.log(err)
// })

async function signup() {
    try{
    let getuserName = await getuser();
    let checkUserName  = await checkUser(getuserName);
    let getpass = await getPassword();
    let chePass = await checkPassword(getpass);
    let enterweb = await enterWeb()
}catch(err){
    console.log(err)
}
}
signup()