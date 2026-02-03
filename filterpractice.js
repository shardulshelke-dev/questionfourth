//filter 

//first 

let marks = [98,86,98,92,78,67,74,69];
let filterMarks = marks.filter((val)=>{
    return val >= 90 ;
})
console.log(filterMarks)


//second

let personAge = [23,43,22,12,15,16,14,13,12];
let fiterPersonage = personAge.filter((val)=>{
    return val >= 18;
})
console.log(fiterPersonage);

//third

let personName = ["shardul" , "krushna" , "prathmesh", "shubham" , "yashodeep" , "suyash"];
let filterPersonName = personName.filter((val)=>{
    let slice = val.charAt(0);
    console.log(slice)
    let condition = "s";
    return condition === slice ;
    
})

console.log(filterPersonName)

//four

let number  = [23,43,64,22,32,10,88,65,37,86,82,36,10];
let filtereven = number.filter((val)=>{
    return val % 2 === 0 ;
})
console.log(filtereven);

//five 

let celebrity = ["shahrukh khan" , "sushant sing rajput" , "amir khan" , "allu arjun" , "hritik roshan"];
let filterCelebrity  = celebrity.filter((val)=>{
    let charAt = val.charAt(0);
    let condition = "s";
    return charAt===condition;

})
console.log(filterCelebrity)