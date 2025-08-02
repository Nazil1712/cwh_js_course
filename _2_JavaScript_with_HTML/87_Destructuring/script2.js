// // ..spread Operator

// //1)
// // let arr = [1,2,3,4,5,6]
// // let obj = {...arr}

// // console.log(obj)



// // const arr1 = [7,8] //Nan
// // const arr1 = [7,8,5,5,5]
// // const sum = (v1,v2,v3)=>{
// //   return v1+v2+v3
// // }

// // console.log(sum(...arr1))



// // Mostly used in React and next.js like this.
// const obj = {
//   name:"Nazil",
//   Company:"ABC",
//   id:184
// }

// const obj2 = {
//   ...obj,
//   id:78
// }

// console.log({...obj, name:"Mussu"}) // here we are overriding values of obj
// console.log({name:"Mussu",...obj}) // here we are overriding values with the help of obj
// console.log(obj2)

// let a = "the"
// let b = "no"
// let c ={a,b}
// console.log(c)