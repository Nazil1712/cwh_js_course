const sum =(a,b,c) =>{
    return a+b+c;
}

let args = [0,1,2]
console.log(sum(null,args,3)) //we have to give 3 parameters here -> args considered as only 1 parameter


console.log(sum(args,2,3))
console.log(sum(...args))