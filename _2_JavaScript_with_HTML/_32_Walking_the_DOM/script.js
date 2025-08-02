// console.log(document.firstChild)

// console.log(document.body.firstChild)
// console.log(document.body.lastChild)
// console.log(document.body.childNodes)


// console.log(document.body.childNodes[0])
// console.log(document.body.childNodes[document.body.childNodes.length - 1])


// console.log(document.body.hasChildNodes())


// Can't apply Array Method on Object
// let arr0 = document.body.childNodes
// let str0 = arr0.toString()

// console.log(arr0)
// console.log(str0)



// Converting into Array
// let arr = Array.from(document.body.childNodes)
// console.log(arr)

// let str = arr.toString()
// let str2 = arr.join(' * ')
// let str3 = arr.pop()
// console.log(str)
// console.log(str2)

// console.log(str3)
// console.log(arr)




// Automatically Updated
console.log(document.body.childNodes)
// Now try to add addition div elememt or any child element of body Console will be automatically updated...


// Iterable through for...of loop

let res = document.body.childNodes
// for(let i of document.body.childNodes){
for(let i of res){
  console.log(i)
}