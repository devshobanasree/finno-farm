const express = require("express");
const router = express.Router();

//importing mongodb schemas
const productSchema = require("../mongodb_models/ProductModel");
const fishProductSchema = require("../mongodb_models/FishProductModel");
const finnoSpecialSchema = require("../mongodb_models/FinnoSpecialModel");


// connection to MongoDB database
const productDB = require("../mongodb_connection/connectToProductDB");


//connection with the product DB
const Product = productDB.model("Product", productSchema);
const FishProduct = productDB.model("FishProduct", fishProductSchema);
const FinnoSpecial = productDB.model("FinnoSpecial", finnoSpecialSchema);



router.get("/search", async (req, res) => {
    const { searchQuery } = req.query;
    // Segregate words from the searchQuery into an array
    const searchWords = searchQuery.split(" ");
    try {
        // regex expresssion
        const searchPattern = searchWords.map(word => `(?=.*\\b${word}\\b)`).join("");
        // Creating the regex object with the regex pattern for searching
        const searchRegex = new RegExp(searchPattern, "i");
        const productsContainingAllWords = await Product.find({ product_name: searchRegex });
        const fishProductsContainingAllWords = await FishProduct.find({ product_name: searchRegex });
        const finnoSpecialContainingAllWords = await FinnoSpecial.find({ product_name: searchRegex });
        // Search for individual words in all three databases
        let searchRegex2 = new RegExp(searchWords.join("|"), "i");
        const productsContainingIndividualWords = await Product.find({ product_name: searchRegex2 });
        const fishProductsContainingIndividualWords = await FishProduct.find({ product_name: searchRegex2 });
        const finnoSpecialContainingIndividualWords = await FinnoSpecial.find({ product_name: searchRegex2 });
        const combinedResults = [
            ...productsContainingAllWords,
            ...fishProductsContainingAllWords,
            ...finnoSpecialContainingAllWords
        ];
        const individualResults = [
            ...productsContainingIndividualWords,
            ...fishProductsContainingIndividualWords,
            ...finnoSpecialContainingIndividualWords
        ];


        const combinedProductIds = new Set(combinedResults.map(product => product.product_id));

        // Filter out products from individualResults that are present in combinedResults
        const uniqueIndividualResults = individualResults.filter(product => !combinedProductIds.has(product.product_id));
        res.status(200).json({ message: "success", combinedResults, uniqueIndividualResults });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
});




module.exports = router;
