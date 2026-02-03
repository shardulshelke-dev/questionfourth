//1️⃣3️⃣ Convert this idea into code using callbacks:

// Order food

// Prepare food

// Deliver food

// Eat food

// Each step should depend on the previous one.

function orderFood(callback){
    let order = prompt("Order some Food");
    callback(order);
}
function preparedFood(order,callback){
    console.log(`Prepared Your ${order}......`);
    setTimeout(() => {
        callback(order)
    }, 3000);
}
function deleverFood(order,callback){
    console.log(`Your ${order} is Delever`)
    callback(order)
}
function eat(order){
   setTimeout(() => {
     console.log(`You eat ${order}`)
   }, 1000);
}
orderFood((a)=>{
    preparedFood(a,(b)=>{
        deleverFood(b,(c)=>{
            eat(c)
        })
    })
})






