/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file

============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version
function cookRice():void{
    console.log("Rice is starting");
    for(let i:number =0;i< 300000000;i++){

    }
console.log("Rice dine !");
}
cookRice();

console.log("Am Farouk yells at the next customer");


// Non-blocking version
function cookRiceAsync():void{
   console.log("Rice is starting"); 
setTimeout(():void=>{
   console.log("Rice done!");  
},1000);
}
cookRiceAsync();

console.log("Am Farouk keeps serving customers");

// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------
function orderRice (callback:(message:string)=>void):void{
       console.log("Calling the rice supplier...");

    setTimeout(() => {
        callback("Rice delivered!");
    }, 1000);
}

orderRice((message: string) => {
    console.log(message);
});

console.log("Am Farouk keeps serving customers while waiting");

// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------
const koshariOrder:Promise<string>=new Promise((resolve,reject)=>{
   setTimeout(() => {
        resolve("Order ready!");
    }, 2000);
}
)
koshariOrder
    .then((message: string) => {
        console.log(message);
    })
    .catch((error: string) => {
        console.log(error);
    });
const sauceOrder: Promise<string> = new Promise<string>((resolve, reject) => {

    reject("We're out of da2a!");

});

sauceOrder
    .then((message: string) => {
        console.log(message);
    })
    .catch((error: string) => {
        console.log(error);
    });



// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------
function getRice(): Promise<string> {
    return new Promise<string>((resolve, reject) => {
        setTimeout(() => {
            resolve("Rice ready");
        }, 1000);

    });
}
function getChickpeas(rice: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
        setTimeout(() => {
            resolve("Chickpeas ready, rice was: " + rice);
        }, 1000);
    });
}
function getSauce(chickpeas: string): Promise<string> {
    return new Promise<string>((resolve, reject) => {
        setTimeout(() => {
            resolve("Sauce added, previous: " + chickpeas);
        }, 1000);
    });

}

getRice()
    .then((rice: string) => {
        return getChickpeas(rice);
    })
    .then((chickpeas: string) => {
        return getSauce(chickpeas);
    })
    .then((result: string) => {
        console.log(result);
    })
    .catch((error: Error) => {
        console.log(error);
    });

// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------
async function makeKoshari(): Promise<void> {
    try {
        const rice: string = await getRice();
        const chickpeas: string = await getChickpeas(rice);
        const sauce: string = await getSauce(chickpeas);
        console.log(sauce);
    }
    catch (error) {
        console.log(error);
    }
}
makeKoshari();




