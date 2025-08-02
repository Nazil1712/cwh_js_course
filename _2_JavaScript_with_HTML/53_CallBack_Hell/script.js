// 1) Synchronous Programming
// let a = prompt("What is your name?")
// let b = prompt("what is your age?")
// let c = prompt("what is your favourite colour?")
// console.log(`${a} is ${b} years old and has ${c} favourite colour.`)



// 2) Asynchronous Programming
// console.log("Start")
// setTimeout(()=>{
//   console.log("Hey I am Good")
// }, 3000)
// console.log("End")




// CallBacks

function loadScript(src, callback) {
  let script = document.createElement("script")
  script.src = src
  script.onload = () => {
    console.log(`Loaded script with src : ${src}`)
    callback(null, src);
  }
  script.onerror = () => {
    console.log(`I am in .onerror`)
    // console.log(new Error(`Src got some error`))
    callback(new Error(`Src got some Error`), src)
  }
  document.body.append(script)
}

const hello = (error, src) => {
  if (error) {
    console.log(error)
    console.log(`Yes Error has been occured with this src: ${src}`)
    return
  }
  alert("Hello World!" + src)
}

function goodMorning(error, src) {
  if (error) {
    console.log(error)
    console.log(`Yes Error has been Occured With the src : ${src}`)
    return
  }
  alert("Good Morning!" + src)
}

// CALLBACK HELL
loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js1",
  function goodMorning(error, src) {
    if (error) {
      console.log(error)
      console.log(`Yes Error has been Occured With the src : ${src}`)
      return
    }

    loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js2",
      function goodMorning(error, src) {
        if (error) {
          console.log(error)
          console.log(`Yes Error has been Occured With the src : ${src}`)
          return
        }

        loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js3",
          function goodMorning(error, src) {
            if (error) {
              console.log(error)
              console.log(`Yes Error has been Occured With the src : ${src}`)
              return
            }

            loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js4",
              function goodMorning(error, src) {
                if (error) {
                  console.log(error)
                  console.log(`Yes Error has been Occured With the src : ${src}`)
                  return
                }

                loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js5",
                  function goodMorning(error, src) {
                    if (error) {
                      console.log(error)
                      console.log(`Yes Error has been Occured With the src : ${src}`)
                      return
                    }

                    loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js6",
                      function goodMorning(error, src) {
                        if (error) {
                          console.log(error)
                          console.log(`Yes Error has been Occured With the src : ${src}`)
                          return
                        }

                        loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js7",
                          function goodMorning(error, src) {
                            if (error) {
                              console.log(error)
                              console.log(`Yes Error has been Occured With the src : ${src}`)
                              return
                            }

                            loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js8",
                              function goodMorning(error, src) {
                                if (error) {
                                  console.log(error)
                                  console.log(`Yes Error has been Occured With the src : ${src}`)
                                  return
                                }

                                loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js9",
                                  function goodMorning(error, src) {
                                    if (error) {
                                      console.log(error)
                                      console.log(`Yes Error has been Occured With the src : ${src}`)
                                      return
                                    }

                                    loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js",
                                      function goodMorning(error, src) {
                                        if (error) {
                                          console.log(error)
                                          console.log(`Yes Error has been Occured With the src : ${src}`)
                                          return
                                        }

                                        loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js",
                                          function goodMorning(error, src) {
                                            if (error) {
                                              console.log(error)
                                              console.log(`Yes Error has been Occured With the src : ${src}`)
                                              return
                                            }

                                            loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js",
                                              function goodMorning(error, src) {
                                                if (error) {
                                                  console.log(error)
                                                  console.log(`Yes Error has been Occured With the src : ${src}`)
                                                  return
                                                }

                                                loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js",
                                                  function goodMorning(error, src) {
                                                    if (error) {
                                                      console.log(error)
                                                      console.log(`Yes Error has been Occured With the src : ${src}`)
                                                      return
                                                    }

                                                    loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js",
                                                      function goodMorning(error, src) {
                                                        if (error) {
                                                          console.log(error)
                                                          console.log(`Yes Error has been Occured With the src : ${src}`)
                                                          return
                                                        }

                                                        loadScript("https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js",
                                                          function goodMorning(error, src) { })

                                                      })

                                                  })

                                              })

                                          })

                                      })

                                  })

                              })

                          })

                      })

                  })

              })

          })

      })

  })