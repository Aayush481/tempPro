import express from 'express';
import bodyParser from 'body-parser';
const app = express();
app.use(bodyParser.json());
app.get("/",(req,res)=>{
    res.json("hello world this is aayush with ci/cd pipeline 4556")
});
app.listen(3000,()=>{
    console.log("server is running on port 3000 with github actions and docker and docker-compose")
})