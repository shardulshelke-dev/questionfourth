
function getData1(a){
return new Promise (resolve=>{
    console.log("Data 1 getting....")    
    setTimeout(() => {

    console.log("First Data get") 
    console.log(`Data 2 getting...`)   
    resolve(a)           
    }, 1000);
})
}
function getData2(a){
    return new Promise (resolve=>{
        setTimeout(() => {
        resolve("Hellow "+a)            

        }, 1000);


    })
}
getData1("shardul")
.then(res=>{  
    return getData2(res)
})
.then(res=>console.log(res))