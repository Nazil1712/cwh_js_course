// // 1) *******************************SetTimeout*****************************************
document.body.innerHTML = "Hello"
let a = setTimeout(function(){
  alert("I am inside The setTimeout")
}, 5000)

let choice = prompt("DO you want to run the setTimeout? (y/n)")

if(choice == 'n'){
  clearTimeout(a)
}

console.log(a) //returns TimerId



// // 2)
// const sum = (a,b,c) =>{
//   console.log(`Hey I am running ${(a+b+c)}`)
//   return a+b+c;
// }

// let b = setTimeout(sum, 3000, 18, 2, 10)
// console.log(b)




// // 3) *******************************SetInterval*****************************************


// let c = setInterval(function(){
//   console.log("I am SetInterval \n")
// }, 3000)
// // Har 3 second ke andar Repeat Hote rehna

// console.log(c)


// NOT WORKING
// let iterationCount = 0;
// const sum = (a, b) => {
//   console.log(a + b)
//   iterationCount++;
//   console.log(iterationCount)

//   let choice = prompt("DO you want to run the clearInterval? (y/n)")
//   if (choice == 'y') {
//     clearInterval(d)
//   }

// }

// if(iterationCount=="5"){
// }

// let d = setInterval(sum, 7000, 5, 5)


