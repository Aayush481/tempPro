import express from 'express';
import bodyParser from 'body-parser';
const app = express();
app.use(bodyParser.json());
app.get("/",(req,res)=>{
    res.json("hello world")
});
app.listen(3000,()=>{
    console.log("server is running on port 3000")
})