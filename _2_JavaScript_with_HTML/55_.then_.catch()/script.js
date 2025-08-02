// //We use promises for parallel Execution -> Here both promises execute parallely

// let p1 = new Promise((resolve,reject)=>{
//   console.log(`I am Promise1 and i am pending`)
//   setTimeout(() => {
//     // console.log(`I am promise and i am fulfilled`)
//     resolve(true)
//     // reject(new Error("HI NAZIL BHAU"))
//   }, 5000);
// })

// let p2 = new Promise((resolve,reject)=>{
//   console.log(`I am promise2 And I am Pending`)
//   setTimeout(()=>{
//     // console.log(`I am promise and i am rejected`)
//     reject(new Error(`I am an Error`))
//   }, 5000);
// })

// // 1)
// // console.log(p1, p2)

// // 2)
// p1.then((value)=>{
//   console.log(value)
// })


// // 2.b) If we want to handle error simultaneously -> RECOMMENDED TO USE
// // p1.then((value)=>{
// //   console.log(value)
// // },(error)=>{
// //   console.log(error)
// // })

// // 2.c) 
// // p1.then(alert)



// // 3) After 3 we will not get error(red), because we have handled/catch it!
// // p2.catch((error)=>{
// //   // console.log(error)
// //   // OR
// //   console.log(`Some error occured in p2`)
// // })

// // 3.b)
// // p2.catch(alert)