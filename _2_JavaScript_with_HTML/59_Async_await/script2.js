async function harry() {
  let delhiweather = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("27 deg")
    }, 1000)
  })

  let bangloreWeather = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("21 deg")
    }, 5000)
  })

  // delhiweather.then(alert)
  // bangloreWeather.then(alert)

  // using await
  console.log("Fetching delhi Weather please Wait")
  let delhiW = await delhiweather
  console.log(`Fetched delhi weather : ${delhiW}`)

  console.log("Fetching banglore Weather please Wait")
  let bangloreW = await bangloreWeather
  console.log(`Fetched banglore weather : ${bangloreW}`)
  return [delhiW, bangloreW]
}

// both async function executes parallely
async function cherry() {
  console.log("Hey I am cheery and now i am waiting")
}

const main_function = async () => {
  console.log("Welcome to weather research room")
  let a = await harry()
  let b = await cherry()

  // Described in Notebook
  // a.then((x) => {
  //   console.log(x)
  // })

  // hence consoling
  console.log(a)

}

main_function()
