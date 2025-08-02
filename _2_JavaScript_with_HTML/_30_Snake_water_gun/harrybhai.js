let cpuI = Math.floor(Math.random()*3)
// or
// let cpu = Number.parseInt((Math.random()*3))

let array = ['S', 'W', 'G']
// or
// let array = ['S', 'W', 'G'][cpuI]
let cpu = array[cpuI];

let user = prompt("Enter S, W, G")


const match = (cpu, user) =>{
  if(cpu===user){
    return "Nobody, Match is Tied!!!"
  }

  else if((cpu==='S'&&user==='W')||(cpu==='W'&&user==='G')||(cpu==='G'&&user==='S')){
    return "cpu"
  }

  else if((cpu==='S'&&user==='G')||(cpu==='W'&&user==='S')||(cpu==='G'&&user==='W')){
    return "user"
  }
}

let result = match(cpu,user);

document.write(`CPU: ${cpu} <br> USER: ${user} <br>  The Winner is ${result} `)








