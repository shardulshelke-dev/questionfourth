// Use async/await: Write an async function that waits for a Promise to resolve.
const apiKey = "ebe3bdb0f3523e4809d29336a3dd8958";
let city_name = document.getElementById("cityInput");
let city_value = city_name.value;
function api(){
    return new Promise ((resolve,reject)=>{
        let Data = fetch("https://api.openweathermap.org/data/3.0/onecall?q={city_value}&lon={lon}&exclude={part}&appid={apiKey}")
    })
} 