/* 
    Solve in Language : JavaScript (only)

    Question : 

    You are given a string
    
    Sample Input 1:
    3is 4the Ronal2do best5 Cris1tiano

    Sample Output 1:
    Cristiano Ronaldo is the best


    Sample Input 2:
    i2s Nazi1l d3halwala

    Sample Output 2:
    Nazil is dhalwala
*/


function solve(inputString) {
    let charArr = inputString.split(" ");
    let posArr = [];
    let ans = " "


    charArr.forEach((v,i,arr)=>{
        for(let c of v) {
            if(Number(c)) {
                posArr[Number(c)-1] = v;
            }
        }
    })

    posArr.forEach((v,i,arr)=>{
        for(let j=0; j<v.length; j++) {
            if(Number(v[j]) == i+1) {
                let strA = v.slice(0,j)
                let strB = v.slice(j+1)
    
                let tempAns = strA.concat(strB)
    
                // console.log(tempAns)
                ans += tempAns + " ";
            }
        }
    })


    console.log(ans)
}

solve("i2s Nazi1l d3halwala")
solve("3is 4the Ronal2do best5 Cris1tiano")