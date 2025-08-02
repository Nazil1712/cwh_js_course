let promise = new Promise(function(resolve,reject){
  alert("I am alert in promise")
  resolve(56)
})

console.log(`Hello One`)

setTimeout(()=>{
  console.log(`Hello two is 2 Seconds`)
},2000)

console.log(`Hello Three`)
console.log(promise)

//We use promises for parallel Execution

// Fetch google.com Homepage ==> console.log("Google HomePage Done")
// Fetch data form the data api
// Fetch picture form the server
// print "downloading......."
// Rest of Script