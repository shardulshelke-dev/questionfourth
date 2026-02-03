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