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


const sleep = () => {
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve(true)
        },1000)
    })
}

const showHack = async (msg)=>{
    await sleep()
    text.innerHTML += `<p> ${msg} </p>`
}

(async()=>{
    for(let i in a){
        await showHack(a[i])
    }
})()