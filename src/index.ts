fetch('http://transport.opendata.ch/v1/connections?from=Lausanne&to=Genève&limit=10')
.then(response => response.json())
.then(data =>  console.log(data))
