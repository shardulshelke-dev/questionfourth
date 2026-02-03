// array For Each

//first 

let number = [34,45,78,67,67,90,97];
number = number.forEach((val)=>{
   console.log(val*2)
})
console.log(number);

//second

let company = ["tcs" , "Vipro" , "infosys"];
company = company.forEach((val)=>{
    console.log(val + "is the best")
    
})
console.log(company);

//third

let marks = [83,43,45,67,,54,65,45,76]
let outoff = 150
marks = marks.forEach((val)=>{
    console.log(val + 50)
})
console.log(marks)

// four 

let fruit = ["banana" , "apple" , "orange" ,  "grapes"];
fruit = fruit.forEach((val)=>{
    console.log(val + "is sweet")
})
console.log(fruit);

//five

let MaharashtraTaluka = ["rahata" , "sangamner" , "rahuri" , "jamkhed"]
MaharashtraTaluka = MaharashtraTaluka.forEach((val)=>{
    console.log(val)
})
console.log(MaharashtraTaluka)