/* // console.log(document.cookie)
// document.cookie = "name=harry1234"
// document.cookie = "name2=harry3456"
// document.cookie = "name=harry789"// will override if key is same
// console.log(document.cookie)

console.log(document.cookie)
document.cookie = "name=harry1234"
document.cookie = "name2=harry3456"
document.cookie = "name=harry789"// will override if key is same
let k = prompt("Enter the key")
let v = prompt("Enter the value")
// document.cookie = `${k}=${v}` // if we write with semicolon then finish......
document.cookie = `${encodeURIComponent(k)}=${encodeURIComponent(v)}`
console.log(document.cookie)

// To decode
console.log(decodeURIComponent(k)) */
