// server ko start karna

const app = require("./src/app")

app.post('/notes',(req,res)=>{
    console.log(req.body)
})

app.listen(3000, () => {
    console.log('server is running on port 3000')
})