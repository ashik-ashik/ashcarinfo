const express = require("express");
const app = express();
const cors = require("cors");
const objectId = require("mongodb").ObjectId;
require("dotenv").config();
app.use(cors());
app.use(express.json());
const port = process.env.PORT || 5121;


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.muk27.mongodb.net/?retryWrites=true&w=majority`;

const client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true, serverApi: ServerApiVersion.v1 });

const runApp = async () => {
  try{
    await client.connect();
     // create database and data-tables
    const database = client.db('my-time-line');
    const careerCollections = database.collection('career');
    
    // post 
    app.post('/addcareer', async (req, res) => {
      const data = req.body;
      const result = await careerCollections.insertOne(data);
      res.json(result);
    });

    // get posts
    app.get("/career", async (req, res)=> {
      const result = await careerCollections.find({}).sort({_id:+1}).toArray();
      res.json(result);
    });


    // delete
    app.delete("/career/:id", async(req, res) => {
      const query = {id : req.params.id};
      const result = await careerCollections.deleteOne(query);
      res.json(result)
    });

  } finally{

  };
}
runApp().catch(console.dir);

app.get('/', (req, res) => {
  res.send("My time line server is working!")
});


app.listen(port, ()=> {
  console.log("Time Line is running!");
})