// async function harry(){
//   let delhiweather = new Promise((resolve,reject)=>{
//       setTimeout(()=>{
//         resolve("27 deg")
//       }, 1000)
//   })

//   let bangloreWeather = new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//       resolve("21 deg")
//     },5000)
//   })

//   // delhiweather.then(alert)
//   // bangloreWeather.then(alert)

//   // using await
//   console.log("Fetching delhi Weather please Wait")
//   let delhiW = await delhiweather
//   console.log(`Fetched delhi weather : ${delhiW}`)

//   console.log("Fetching banglore Weather please Wait")
//   let bangloreW = await bangloreWeather
//   console.log(`Fetched banglore weather : ${bangloreW}`)
//   return[delhiW, bangloreW]
// }

// // both async function executes parallely
// async function cherry(){
//   console.log("Hey I am cheery and i am not waiting")
// }

// console.log("Welcome to weather research room")
// let a = harry()
// let b = cherry()
// a.then((x)=>{
//   console.log(x)
// })
