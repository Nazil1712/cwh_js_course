const fetchAPI = async (todo) => {
  let options = {
    method: "POST",
    headers: {
      "Content-type": "application/json"
    },
    body: JSON.stringify(todo),
  }

  let response = await fetch('https://jsonplaceholder.typicode.com/posts', options)
  let json = response.json()
  return json
}

const getTodo = async(id)=>{
  let response = fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
  let result = (await response).json();
  return result
}

const main2 =async()=>{
  let todo = {
    title: "Harry2",
    body: "bhai2",
    userId: 110,
  }
  let ans = await fetchAPI(todo)
  console.log(ans)
  console.log(await getTodo(1))
}

main2()