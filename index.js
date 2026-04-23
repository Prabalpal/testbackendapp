require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000
const githubData=[
    "yoo pagla ccccc"
]
app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/x.com',(req,res)=>{
    res.send("tanmoypal")
})

app.get('/login',(req,res)=>{
    res.send('<h1>login at company 7')
})

app.get('/github',(req,res)=>{
    res.send(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
