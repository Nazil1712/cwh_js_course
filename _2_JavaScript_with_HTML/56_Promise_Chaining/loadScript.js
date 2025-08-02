const loadScript = (src,callback) =>{
  return new Promise((resolve,reject)=>{
    let script = document.createElement("script")
    script.src = src
    document.body.append(script)
    script.onload =()=>{
      resolve("Script has been loaded sir")
    }
    script.onerror =()=>{
      reject(new Error("Sorry but Error is there"))
    }
  })
}

let ans = loadScript("/_3_cwh_JS_Course/_2_JavaScript_with_HTML/48_Event_Listner/script.js")


// ans.then((value)=>{
//   console.log(value)
// }, (error)=>{
//   console.log(error)
// })

// Can also do like this
// ans.then((value)=>{
//   console.log(value)
// }).catch((error)=>{
//   console.log(error)
// })


/* We can load Multiple script "IF and only if" first script is loaded without the problem of Callback hell
 (Our code will not grow horizontaly)

because if first script is not loaded control goes to to .catch(()=>{}) 
and if first script is loaded control goes to .then(()=>{})

*/

ans.then((value)=>{
  console.log(value)
  return loadScript("/_3_cwh_JS_Course/_2_JavaScript_with_HTML/48_Event_Listner/script.js")
}).then((value)=>{
  console.log("Second script is also loaded ")
}).catch((error)=>{
  console.log(error)
})

