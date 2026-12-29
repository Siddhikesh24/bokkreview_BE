require ("dotenv").config();
const express = require("express");
const cors = require("cors");
const {MongoClient, Collection} = require("mongodb");

const PORT = process.env.PORT
const URL = process.env.URL
const DATABASE = process.env.DATABASE
const COLLECTION = process.env.COLLECTION

const app = express();
app.use(cors());
app.use(express.json());


app.post("/sr", async (req,res)=>{
    //2nd approach
    // const { name, title, review } = req.body;
    // const con = new MongoClient(URL);

    // try {
    //     await con.connect();
    //     const coll = con.db(DATABASE).collection(COLLECTION);
    //     const response = await coll.insertOne({ name, title, review });
    //     res.status(201).json(response);
    // } catch (error) {
    //     console.error("Failed to save review:", error);
    //     res.status(500).json({ error: "Failed to save review" });
    // } finally {
    //     await con.close();
    // }

    let name = req.body.name;
    let title = req.body.title;
    let review = req.body.review;

    const con = new MongoClient(URL);
    const db = con.db(DATABASE);
    const coll = db.collection(COLLECTION);

    const doc = {"name":name,"title":title,"review":review};

    coll.insertOne(doc)
    .then(response=>{
        res.send(response);
    }).catch(err=>{
        res.send(err);
    });
});

app.get("/gr", async (req,res)=>{
    const con = new MongoClient(URL);
    //2nd approach
    // try {
    //     await con.connect();
    //     const coll = con.db(DATABASE).collection(COLLECTION);
    //     const response = await coll.find().toArray();
    //     res.json(response);
    // } catch (error) {
    //     console.error("Failed to load reviews:", error);
    //     res.status(500).json({ error: "Failed to load reviews" });
    // } finally {
    //     await con.close();
    // }

    const db = con.db(DATABASE);
    const coll = db.collection(COLLECTION);

    coll.find().toArray()
    .then(response=>{
        res.send(response);
    }).catch(err=>{
        res.send(err);
    });
});


app.listen(PORT,()=>{
    console.log("ready @ " + PORT);
});
