//Create a Promise that resolves with "Success" and handle it with .then.

let api = new Promise((resolve,reject)=> {
  console.log("Data Processing...........");
  resolve("success");
  reject(err)
})

api
.then(res=>{
    console.log(res)
})
.catch(err=>{
    console.log(err)
})