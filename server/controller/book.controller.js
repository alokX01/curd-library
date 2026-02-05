const { json } = require("express");
const { Book } = require("../model/book.model")

const handleBookStoreController = async (req, res) => {
    try {
        const body = req.body;
        if (!body.BookName || !body.BookTilte || !body.Author || !body.SellingPrice) {
            return res.status(400).json({ Message: "All feilds are required", Success: false })
        }

        const bookAdd = await Book.insertOne(body);

        if (bookAdd) {
            return res.status(201).json({ Message: "Data created successfully!!", Success: true, Id: bookAdd?._id, })
        }
        console.log("bookAdd", bookAdd);
    } catch (error) {
        return res.status(500).json({ Message: error.Message, Success: false })
    }
}
const handleBookListController = async (req, res) => {
    try {
        const bookList = await Book.find({});
        return res.status(200).json({ Message: "All book fetched successfully", Success: true, TotalCount: bookList.length, bookList: bookList })
    } catch (error) {
        return res.status(400).json({ Message: error.Message, Success: false })
    }
}

const handleBookDeleteController = async (req, res) => {
    const  body  = req.body
    try {
        const deleted = await Book.deleteOne({_id:body.Id})
        if(deleted.acknowledged){
           return res.json({ Message: "Book deleted successfully!!", Success: true,})
        }
    } catch (error) {
        return res.status(400).json({ Message: error.Message, Success: false })
    }
}

const handleBookUpdateController = async (req, res) =>{
    const body  = req.body
    
    try {
        const update  = await Book.updateOne({_id:body?._id}, {$set:body})
        if(update?.acknowledged){
            return res.json({ Message: "Book updated successfully!!", Success: true,})
        }
    } catch (error) {
        return res.status(400).json({ Message: error.Message, Success: false })
    }
}


module.exports = { handleBookStoreController, handleBookListController,handleBookDeleteController, handleBookUpdateController }