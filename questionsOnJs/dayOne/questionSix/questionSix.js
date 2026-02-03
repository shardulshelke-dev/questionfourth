//Create an object and add a new property dynamically, then log the object.

let student = {
    Name : "shardul",
    age : 18
}
let a = prompt("Enter you r key");
let b = prompt("Enter Your value");

student[a] = b;
console.log(student);

