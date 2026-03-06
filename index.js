const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/Product");

const app = express();
app.use(express.json());

mongoose.connect("mongodb+srv://harsh:Harsh1S2@cluster0.cxsb8iv.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

async function runExperiment(){

const product = new Product({
name: "Premium Headphones",
category: "Electronics",
variants: [
{
sku: "HP-BL-001",
color: "Black",
price: 199.99,
stock: 15
},
{
sku: "HP-WH-001",
color: "White",
price: 209.99,
stock: 8
}
],
reviews: [
{
userId: new mongoose.Types.ObjectId(),
rating: 5,
comment: "Excellent sound quality"
}
],
avgRating: 5
});

await product.save();
console.log("Product Added");

}

app.get("/", (req,res)=>{
res.send("Product Catalog API Running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
console.log("Server running");
});

runExperiment();