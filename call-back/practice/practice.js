//Write a simple callback function that prints “Task Completed” after 2 seconds.

function checkTask(callback){
    console.log("Task Start......");
    callback();
}
function checkCompletion(){
    setTimeout(()=>{
        console.log("Task Complete")
    },2000)
}
checkTask(()=>{
    checkCompletion()
})

//Create a function calculate(a, b, callback)
// Use a callback to add two numbers and print the result.

function calculate(a,b,callback){
   return callback(a,b)
}
function sum(a,b){
    return a+b
}
console.log(calculate(1,9,sum));

//Write a program where:
// A function takes a name
// Uses a callback to print:
// “Hello, <name>”

function getName(callback){
    let user = prompt("Enter Your Name");
    callback(user)
}
function printName(a){
    console.log(a)
}
getName((user)=>{
   printName(user)
});


// 9️⃣ Write a callback-based function that:

// Waits 1 second

// Then prints “Step 1 done”;

function step(callback){
    console.log("step 1 start......");
    callback()
}
function step1(){
    setTimeout(()=>{
     console.log("step 1 done....")
    },2000)
}

step(()=>{
    step1()
})

// 1️⃣0️⃣ Write a function that:

// Fetches fake user data using setTimeout

// Uses a callback to print the data

function fetchData(callback){
    let user = prompt("Enter your n")
    setTimeout(()=>{
    let fetching = fetch(user)
    callback(fetching);
    },2000)
}
function printData(data){
    console.log(data)
}
fetchData((d)=>{
    printData(d)
})

//1️⃣1️⃣ Create a program using nested callbacks:

// Step 1 → “User registered”

// Step 2 → “User logged in”

// Step 3 → “Dashboard loaded”

// (Use setTimeout for each step)

function ragister(callback){
    console.log("user ragistered")
    let ragist = prompt("enter name")
    callback(ragist)
}
function login(callback){
    console.log("user Log in")
    callback();
}
function loded(){
    console.log("Dashborded loaded")
}
ragister((user)=>{
    login((user2)=>{
      loded()
    })
})