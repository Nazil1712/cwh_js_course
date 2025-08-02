// // 1) Synchronous Programming
// // let a = prompt("What is your name?")
// // let b = prompt("what is your age?")
// // let c = prompt("what is your favourite colour?")
// // console.log(`${a} is ${b} years old and has ${c} favourite colour.`)



// // 2) Asynchronous Programming
// // console.log("Start")
// // setTimeout(()=>{
// //   console.log("Hey I am Good")
// // }, 3000)
// // console.log("End")




// // CallBacks

// function loadScript(src, callback){
//   let script = document.createElement("script")
//   script.src = src
//   script.onload = ()=>{
//     console.log(`Loaded script with src : ${src}`)
//     callback(src);
//   } 
//   script.onerror = () =>{
//     console.log(`Error in loading src kindly check The SRC,  with SRC : ${src}`)
//     console.log(new Error(`Src got some error`))
//   }
//   document.body.append(script)
// }

// const hello = (src) =>{
//   alert("Hello World!" + src)
// }

// const goodMorning = (src) =>{
//   alert("Good Morning!" + src)
// }

// // loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js", hello)
// // We are not giving parametre here to function BECAUSE we are passing function as an variable/argument and fir us ko execute kar de rahe he........

// // OR 

// // loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js", (src)=>{
// //   console.log(`Hey i am CallBack with src ${src}`)
// // })

// // Erronious Link
// loadScript("https://NAzilcdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js", (src)=>{
//   console.log(`Hey i am CallBack with src ${src}`)
// })