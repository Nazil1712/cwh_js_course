// // 1)
// let a = {
//   name: "nazil",
//   lang: "English",
// }
// console.log(a)

// let p = {
//   run: ()=>{
//     alert("Run")
//   }
// }
// a.__proto__ = p
// a.run()



// 2)
let a = {
  name : "Nazil",
  language: "English",
  run: ()=>{
    alert("Self run")
  },
}

let p = {
  run : ()=>{
    alert("Run")
  }
}
a.__proto__ = p;
a.run()

p.__proto__= {
  name2 : "Jackie",
}

console.log(a.name2)
