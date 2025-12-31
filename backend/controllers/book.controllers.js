import mongoose from "mongoose";
import books from "../model/books.model.js";

//   getting all books
export const get_all_Books = async (req, res) => {
  try {
    const fetchingData = await books.find();

    res.status(200).json({
      success: "true",
      message: "you just  found your data  ",
      data: fetchingData,
    });
  } catch (error) {
    res.status(500).json({
      success: "false",
      message: `you aint find your data${error}`,
    });
  }
};

// getting single books through id
export const get_single_Books = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({
      success: "false",
      message: "Invalid book ID format",
    });
  }
  try {
    const book = await books.findById(id);
    res.status(200).json({
      success: "true",
      message: "Book retrieved successfully  ",
      data: book,
    });
  } catch (error) {
    res.status(400).json({
      success: "false",
      message: `you  encountrred error ${error} `,
    });
  }
};

// saving single books

export const saving_single_books = async (req, res) => {
  // res.send("post routes!");
  const book = req.body;
  if (
    !book.titile ||
    !book.author ||
    !book.discription ||
    !book.price ||
    !book.cover_URL
  ) {
    return res
      .status(400)
      .json({ success: false, messege: "try to fill all requirement " });
  }

  const newBook = new books(book);
  try {
    await newBook.save().then(() => {
      console.log("your db new book saved successfully");
    });
  } catch (error) {
    res.status(500).json({ success: false, message: `error accured ${error}` });
  }
};

export const updating_single_books = async (req, res) => {
  try {
    const { id } = req.params;
    const updateFromBody = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      res.status(404).json({
        success: "false",
        message: "please enter valid id ",
      });
    }

    const updateBooks = await books.findByIdAndUpdate(id, updateFromBody);

    res.status(200).json({
      success: "true",
      message: "you updated your date",
      date: updateBooks,
    });
  } catch (error) {
    res.status(500).json({
      success: "false",
      message: `there's error${error}`,
    });
  }
};

export const deleting_single_books = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      req.status(404).json({
        success: "false",
        message: "enter valid id",
      });
    }

    const deleting_by_passed_id = await books.findByIdAndDelete(id);

    res.status(200).json({
      success: "true",
      message: "you updated your date",
      date: deleting_by_passed_id,
    });
  } catch (error) {
    res.status(500).json({
      success: "false",
      message: `server not found ${error}`,
    });
  }
};
