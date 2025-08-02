let counter = 1;

const getData = (name,age) =>{
    console.log(name)
    console.log(age)
    console.log("Fetching data",counter++)
}


const debounceFunction = function (fn,delay) {
    let timerId;
    return function() {
        let context = this,
            args = arguments

        clearTimeout(timerId)
        timerId = setTimeout(()=>{
            fn.apply(context, arguments)
        },delay)
    }
}

const betterFunction = debounceFunction(getData("Nazil",21),300)