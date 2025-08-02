// try{
//   console.log(harry)
// }catch(error){
//   console.log(error)
//   console.log(error.name)
//   console.log(error.message)
// }


// throwing an error
// try{
//   throw new ReferenceError("Harry is not good")
// }catch(error){
//   console.log(error)
//   console.log(error.name)
//   console.log(error.message)
//   console.log(error.stack)
// }


try{
  let age = prompt("Enter your age")
  age = Number.parseInt(age)
  if(age>150){
    throw new ReferenceError("This is probably not true")
  }
}catch(error){
  console.log(error)
}

console.log("This script is still running")