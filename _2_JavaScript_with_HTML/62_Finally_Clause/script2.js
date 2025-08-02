const fun = () => {
  try {
    let a = 0
    // error in try
    // console.log(program)
    console.log("Program is executing successfully")
    return
  }
  catch (error) {
    console.log(error)
    // error in catch
    // console.log(hi)
  }
  finally {
    console.log("I am finally clause: i will execute everyTime")
  }
}

fun()

console.log("End of the program")

