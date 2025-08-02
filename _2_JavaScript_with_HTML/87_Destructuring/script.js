// DESTRUCTURING (...rest)
// 1)
// let arr = [1,2,3]
// let [a,b] = arr

// console.log(a)
// console.log(b)


// 2)
// let arr = [1,2,3]
// let [a,b,c,d] =arr
// console.log(a)
// console.log(b)
// console.log(c)
// console.log(d) // -> undefined becuase.... 

// but it will be ok if you put more values on right side i.e. in array
// let arr = [1,2,3,4,5,6,4]
// let [a,b] = arr



// 3) Using ...rest opearator
// let arr = [1,2,3,4,5,6]
// let [a,b,...rest] = arr
// console.log(a)
// console.log(b)
// console.log(rest)


// 4)skipping elements
// let arr = [1,2,3,4,5,6,7,5,89]
// let [a, , ,...rest] = arr
// console.log(a)
// console.log(rest)

// 5) InCase of Obj
// let {a,b} = {a:"Nazil", b:"Dhalwala"}
// console.log(a)
// console.log(b)


