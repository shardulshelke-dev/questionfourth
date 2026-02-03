//reduce 

//first 

let numberone = [12,24,34,32,53,75,45,85,62,75];
let reducenumber = numberone.reduce((prev,next)=>{
    return prev+next ;
})
console.log(reducenumber)

//second 
let MyMarks = [98,75,45,86,65,86];
let persontage = MyMarks.reduce((prev,next)=>{
    return prev + next ;
})

console.log(persontage);

//third 

let myBill = [93,45,96,96,67,87,86];
let totalBil = myBill.reduce((prev,next)=>{
    return prev + next ;    
})
console.log(totalBil);

//fourth

let distance = [2,3,6,4,7,4,9,23,11,3,6,7];
let totalDistance = distance.reduce((prev,next)=>{
    return prev + next
})
console.log(totalDistance)
//five

let productPrice = [89,90,67,87,67,,97,99,78,77];
let tatalproductPrice = productPrice.reduce((prev,next)=>{
    return prev + next ;
})

console.log(tatalproductPrice)

//six 

let num = [97,66,76,88,97,56,78,79,90];
let gretestnum = num.reduce((prev,next)=>{
    return prev > next ? prev : next ;
})
console.log(gretestnum);

//seven 

let studentMarks = [98,96,74,91,89,90,91,92,88,90,91,96,90];
let hightestmarks = studentMarks.reduce((prev,next)=>{
    return prev > next ? prev : next ;
})
console.log(hightestmarks);

// eight

let StudyMetererialPrice = [67,87,97,78,98,8,99,8,78,100,546,65,6345,76,67];
let hightestPrice = StudyMetererialPrice.reduce((prev,next)=>{
    return prev > next ? prev : next ;
})
console.log(hightestPrice);

//nine 

let  variables = [66,564,754,46,74,47,546,5756,56,456,456,456,45635,3,545,6,789];
let highestVarible = variables.reduce((prev,next)=>{
    return prev > next ? prev : next ;
})
console.log(highestVarible);

//ten

let fruitPrice = [99,100,34,45,234,97,54,343,234,43,23,131,123,157];
let highastPrice = fruitPrice.reduce((prev,next)=>{
    return prev > next ? prev : next ;
})
console.log(highastPrice);
