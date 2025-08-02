let a = [
  "Initializing Hack tool...",
  "Connecting to Facebook...",
  "Connecting to server 1...",
  "Connection failed. Retrying...",
  "Connecting to server 2",
  "Connected Successfully...",
  "Username iamharry...",
  "Trying Brute Force...",
  "200K passwords tried...",
  "Match not found",
  "Another 200K passwords tried...",
  "Match not found...",
  "Another 200K passwords tried...",
  "Match not found...",
  "Another 200K passwords tried...",
  "Match found...",
  "Accessing Account...",
  "Hack Successful..."
]

let text = document.getElementById("text")

const sleep =async()=>{
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
      resolve(true)
    }, 2000)
  })
}

const showHack =async(message)=>{
  await sleep();
  text.innerHTML = text.innerHTML + message + "<br>"
}

(async ()=>{  
  for(let i in a){
    await showHack(a[i])
  }
})()




