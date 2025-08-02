// 7) Delete
// let num = [1,2,3,4,5,6,7,8,9]
// console.log(num.length)
// delete num[0];
// console.log(num)
// console.log(num.length)

//8) Concat
// let num1 = [2,3,4,5,6,7,8,9]
// let num2 = [10,11,12,13,14,15,16,17,18,19]
// let num3 = [0,1]
// let num4 = [20];

// let newArr = num3.concat(num1,num2,num4)
// console.log(newArr)

// 9) Sort
// let a = [55,22,3,14,5,6,7,8,229];
// //14 22 229 3 5 55 6 7 8
// a.sort();
// console.log(a) //Alphabatically sorted

// let b = ['f','r','g','a','z','t'];
// b.sort();
// console.log(b)


//Sort() with Compare Function 
// let ascending = (a, b) =>{
//   return a-b
// } 
// let descending = (a,b) =>{
//   return b-a;
// }
// let c = [10,9,45,8,7,3,6,5,2,1,-6];
// // -6-1 = -7
// // 1-2 = -1
// // 2-3 = -1
// // 3-5 = -2
// // 6-7 = -1
// c.sort(ascending)
// console.log(c)
// c.sort(descending)
// console.log(c)


// 10) Reverse
// let num1 = [2,3,4,5,6,7,8,9]
// num1.reverse();
// console.log(num1)


// 11) splice
// let num1 = [2,3,4,5,6,7,8,9]
// //          0 1 2 3 4 5 6 7
// let ty = num1.splice(2,3, 1025,1026,1027,1028,1029,1030)
// console.log(num1)
// console.log(ty)
// console.log(typeof ty)

// 12) Slice
let num7 = [551,22,3,14,5,6,7,8,229];
//          0    1 2  3 4 5 6 7  8
let newNum = num7.slice(2); //3,14,5,6,7,8,229
console.log(newNum, "Type of newNum is : ", typeof newNum)

let newNum2 = num7.slice(2,5) //3,14,5
console.log(newNum2)

console.log(num7)  //Doesnot modify original Array
