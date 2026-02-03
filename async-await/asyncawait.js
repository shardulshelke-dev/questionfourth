//first task

function api(){
  return new Promise (resolve=>{
      setTimeout(() => {
        resolve("Data")
      }, 1000);
  })

  }


async function getData() {
let result = await api();
console.log(result)
}
getData()

//second task 

function getData(){
return new Promise (resolve=>{
    console.log("Procesing")
    let Data = "Complete"
    resolve(Data)
})
}
async function PrintData() {
    let result = await getData();
    console.log(result)
}
PrintData()






