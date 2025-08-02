// // 5) Array Map Method
// let a = [0, 0, 0, { a: "b" }, { b: "c" }, { c: "d" }];
// a = a.slice(3, a.length);
// let t = a.map((value, index, array) => {
//   //   console.log(value, index, array)
//   return value; // Can perform Any Operation
// });
// console.log(t);

// NOT ABLE TO CREATE A NEW ARRAY
// let t2 = a.forEach((value, index, array)=>{
//   console.log(value, index, array)
//   // return value+1;
// })
// // console.log(t2)

// 6) Array filter MEthod
// let arr2 = [3,5,45,23,21,0,]
// let newa2 = arr2.filter((e)=>{
//   return e>10;
// })
// console.log(newa2)

// let new3 = arr2.filter((v)=>{
//   return v<10;
// })
// console.log(new3)

// 7) Array Reduce MEthod
// let arr8 = [1,2,3,5,2,1]
// // let newarr4 = arr8.reduce((h1, h2)=>{
// //   return h1 + h2
// // })
// // console.log(newarr4)

// const reduce_func = (e,e2)=>{
//   return e - e2;
// }
// let newarr5 = arr8.reduce(reduce_func);
// console.log(newarr5)


let a =  "https://www.swiggy.com/collections/97264?collection_id=97264&header_title=Navaratri&tags=layout_worldcup2&type=rcv2"


console.log(a.slice(a.match("=").index+1, a.match("=").index+1+5))