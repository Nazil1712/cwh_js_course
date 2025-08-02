let p = fetch("https://goweather.herokuapp.com/weather/Ny")

p.then((response)=>{
  console.log(response)
  // return response.text()
  // return response.json()
  return response.headers

}).then((v2)=>{
  console.log(v2)
})