// const loadScript = async(src)=>{
//   return new Promise((resolve,reject)=>{
//     let script = document.createElement("script")
//     script.src = src
//     document.body.append(script)
//     script.onload =()=>{
//       resolve("Script is loaded")
//     }
//     script.onerror =()=>{
//       reject(new Error("Script is having an error"))
//     }
//   })
// }

//Q1
// let ans = loadScript("/_j3_cwh_JS_Course/_2_JavaScript_with_HTML/47_Browser_Events/script.js")
// ans.then(alert,alert)


// Q2
// we are making main2() because await can be used only inside async function
// const main2 =async()=>{
//   let ans = await loadScript("/_3_cwh_JS_Course/_2_JavaScript_with_HTML/47_Browser_Events/script.js")
//   console.log(ans)
// }

// main2()


// Q3
// const q3 = async()=>{
//   return new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//       reject(new Error("after 3 sec"))
//     }, 3000)
//   })
// }

// const main3=async()=>{
//   try{
//     let ans2 = await q3()
//     console.log(ans2)
//   }catch(error){
//     // console.log(error)
//     console.log("This error has been handled")
//   }
// }

// main3()


// Q4
const q4 =async()=>{
  let p1 = new Promise((resolve,reject)=>{
    setTimeout(() => {
      resolve("p1")
    }, 1000);
  })
  let p2 = new Promise((resolve,reject)=>{
    setTimeout(() => {
      resolve("p2")
    }, 2000);
  })
  let p3 = new Promise((resolve,reject)=>{
    setTimeout(() => {
      resolve("p3")
    }, 3000);
  })

  console.time("run")
  // let a1 = await p1
  // let a2 = await p2
  // let a3 = await p3
  // console.log(a1, a2, a3)

  // let a1 = p1
  // let a2 = p2
  // let a3 = p3
  // let a123 = await Promise.all([a1,a2,a3])
  // console.log(a123)
  console.timeEnd("run")
}

q4()