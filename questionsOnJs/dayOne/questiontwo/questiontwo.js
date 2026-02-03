//Use logical OR (||) to set a default value: if userInput is falsy, set it to "default".

let userInput = prompt("enter a string");
let result = userInput || "defalt";
console.log(result)