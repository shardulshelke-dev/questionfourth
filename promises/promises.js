let prmises = new Promise ((resolve,reject)=>{
setTimeout(()=>{
    let internet = true;
    if(internet){
        resolve("Data Loded....")
    }else{
        reject("Something error..")
    }
},2000)
})


prmises
.then(result =>{
    console.log(result)
})
.catch(err=>{
    console.log(err)
});
// second

function step1(){
  return new Promise(resolve=>{
    setTimeout(()=> resolve("step 1 Done"),1000)
  })
}

function step2(massage){
  return new Promise(resolve=>{
    setTimeout(()=> resolve("step 2 Done " + massage),2000)
  })
}
console.log("Fetching Data 1 .....")
step1()
.then((result)=>{
    console.log(result)
    console.log("Feching Data 2 .....")
    return step2(result)
})
.then(res=>console.log(res))
.catch(err=>console.log(err))

//third task 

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
.then(res=> getData2(res))
.then(res=> console.log(res))
.catch(err=> console.log(err))