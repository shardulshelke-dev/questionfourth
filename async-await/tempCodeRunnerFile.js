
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
