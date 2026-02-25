import express from 'express';

const app = express();
const PORT = process.env.PORT ?? 8080 ;

app.get('/', (req,res)=>{
    return res.json({
        message: "CI-CD pipeline build successfully",
        version: '1.0.1',
        author: 'avik_rakshit',
        timeStamp: Date.now()
    })
})

app.listen(PORT, ()=>{
    console.log(`Server is running at port ${PORT}`)
})
