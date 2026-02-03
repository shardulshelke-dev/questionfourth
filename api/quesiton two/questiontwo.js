let para = document.getElementsByTagName("p");
console.log(para)
async function getData() {
    try {
    let data = await fetch("https://api.worldbank.org/v2/region?format=json");
    let resoponse = await data.json();
    if(!resoponse.ok){
        throw new console.error("error is occuered"); 
    }
    para[0].innerText = resoponse[1][43].name;
    console.log(resoponse)       
    } catch (err) {
        console.log(err.meseage)
    }
}
getData();

// 2️⃣ Handle API error (404 / 500)

// Modify Question 1:

// Check response.ok

// Throw error if API fails

// Catch and print error message

// 👉 Focus: response.ok + throw + catch

