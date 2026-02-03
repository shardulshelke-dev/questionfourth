// Write an async function that returns a string and log its result using .then().

function greet(){
    return new Promise((resolve,reject)=>{
       resolve("hellow")
    })
}


// Create an async function that waits 2 seconds using setTimeout and then prints "Hello Async".
async function greetTwo() {
    setTimeout(() => {
        console.log("Hellow Async")
    }, 2000);
}
greetTwo();

// Convert a Promise-based function using .then() into async/await.

async function greetThree() {
    let value = await greet();
    console.log(value)  
}
greetThree();

// Convert this function to use async/await:

function delay(){
  return new Promise(resolve => {
    setTimeout(() => resolve("Done"), 1000);
  });
}

async function api() {
    let delay = await delay();
    console.log(delay);
}
api(); 

// 🟢 Beginner Level (1–3)
// 1️⃣ Convert Promise to async–await

// You are given this Promise-based code.
// 👉 Convert it to async–await

// function getData() {
//   return fetch("https://api.example.com/users")
//     .then(res => res.json())
//     .then(data => console.log(data))
//     .catch(err => console.log(err));
// }

async function getData() {
    try {
       let data = await fetch("https://api.example.com/users");
       let result = await data.json();
       if(!result.ok){
        throw new Error("resoponse is not ok")
       }
       console.log(result); 
    } catch (err) {
        console.log(err.massage)
    }
    
} 
getData();

    function getApi(){
        return new Promise((resolve,reject)=>{
     
            
            reject("error is occured")
        })
    }

    async function asyncwork() {
        try {
            let getData = await getApi();
            console.log(getData);
        } catch (err) {
            console.log("maual error ",err)
        }
    }
    asyncwork()

// 4️⃣ Sequential async calls

// You have three functions:

// fetchUser()
// fetchPosts(userId)
// fetchComments(postId)


// 👉 Using async–await, call them one after another so that:

// posts depend on user

// comments depend on posts

function fetchUser(){
    return new Promise((resolve,reject)=>{
      let api = fetch("www.google.com");
      resolve(api)
      reject("occured")
    })
    
}

