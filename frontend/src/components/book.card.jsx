import { LuTrash } from "react-icons/lu";
import { FiEdit } from "react-icons/fi";
import { CiCircleMore } from "react-icons/ci";
import { FaEdit } from "react-icons/fa";
import { confirmAlert } from "react-confirm-alert";
import { FaWindowClose } from "react-icons/fa";
import "react-confirm-alert/src/react-confirm-alert.css";

import { useBookStore } from "../store/book.store";
import Modal from "react-modal";
import { useState } from "react";
Modal.setAppElement("#root");

function Book({ book }) {
  const [isOpen, setIsOpen] = useState(false);

  const [bookUpdate, setBookUpdate] = useState(book);

  const { deleteBook } = useBookStore();
  const handleDelete = async (bookId) => {
    confirmAlert({
      title: "confirm to delete",
      message: "are you sure you want to delete this ",
      buttons: [
        {
          label: "Yes",
          onClick: async () => {
            const { success, message } = await deleteBook(bookId);
            if (success) {
              console.log("book delted succesfully");
            } else {
              console.log("failed to delete book");
            }
          },
        },
        {
          label: "No",
          onClick: () => console.log("cancel delting "),
        },
      ],
    });
  };

  console.log(bookUpdate);
  return (
    <div className="bg-blue-50  flex-1 p-2 rounded-xl shadow-md">
      <img className=" w-full h-[230px] rounded-lg " src={book.cover_URL} />

      <h2 className="text-xl font-bold text-blue-800 flex justify-around py-2">
        <span className=" ">title:{book.titile}</span>
        <span className="mx-auto">price:{book.price}</span>
      </h2>
      <hr className="bg-blue-100 h-[2px]" />

      <div>
        <h3 className="text-lg text-blue-900">lang:{book.language}</h3>
        <h3 className="text-lg text-blue-900">createdAt: {book.createdAt}</h3>
        <h3 className="text-lg text-blue-900">updatedAt:{book.updatedAt}</h3>
      </div>
      <hr />
      <div className="flex items-center gap-2 in">
        <button
          onClick={() => setIsOpen(true)}
          className="text-lg text-red-800 hover:text-red-600 transition-all duration-100 hover:-translate-y-1.5"
        >
          <span className="flex items-center gap-0.5">
            <FiEdit className="inline-block" />
            UPDATE
          </span>
        </button>

        <button className="text-lg text-red-800 hover:text-red-600 transition-all duration-100 hover:-translate-y-1.5">
          <span className="flex items-center gap-0.5">
            <CiCircleMore className="inline-block" />
            MORE
          </span>
        </button>
        <button
          onClick={() => handleDelete(book._id)}
          className="text-lg text-red-800 hover:text-red-600 transition-all duration-100  hover:-translate-y-1.5"
        >
          <span className="flex items-center gap-0.5">
            <LuTrash className="inline-block space-x-1 " />
            DELETE
          </span>
        </button>
      </div>

      <Modal
        isOpen={isOpen}
        className="bg-blue-50 max-w-[800px] min-h-[80vh] mx-auto my-auto p-10 rounded-lg   "
      >
        <div className="flex justify-between ">
          <h1 className="text2xl font-bold  text-blue-500 text-3xl">
            <FaEdit />{" "}
          </h1>
          <button
            className="text-3xl text-red-800"
            onClick={() => setIsOpen(false)}
          >
            <FaWindowClose />
          </button>
        </div>
        <hr className="text-3xl bg-black m-4" />

        <div className=" flex flex-col   text-3xl gap-4   ">
          <input
            type="text"
            placeholder="book title"
            className="p-3 rounded  bg-white "
            value={bookUpdate.titile}
            onChange={(e) =>
              setBookUpdate({ ...bookUpdate, titile: e.target.value })
            }
          />
          <input
            type="text"
            placeholder=" book author"
            className="p-3 rounded  bg-white "
            value={bookUpdate.author}
            onChange={(e) =>
              setBookUpdate({ ...bookUpdate, author: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="book price"
            className="p-3  rounded  bg-white "
            value={bookUpdate.price}
            onChange={(e) =>
              setBookUpdate({ ...bookUpdate, price: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="book languaga "
            className="p-3  rounded  bg-white "
            value={bookUpdate.language}
            onChange={(e) =>
              setBookUpdate({ ...bookUpdate, language: e.target.value })
            }
          />
          <input
            type="text"
            placeholder=" book cover"
            className="p-3  rounded  bg-white "
            value={bookUpdate.cover_URL}
            onChange={(e) =>
              setBookUpdate({ ...bookUpdate, cover_URL: e.target.value })
            }
          />
          <input
            type="text"
            placeholder="book description"
            className="p-3 rounded  bg-white "
            value={bookUpdate.discription}
            onChange={(e) =>
              setBookUpdate({ ...bookUpdate, discription: e.target.value })
            }
          />
        </div>

        <div className="flex flex-col gap-3 text-2xl mt-3">
          <button className="bg-blue-400 ">update</button>
          <button className="bg-blue-400 ">delete</button>
        </div>
      </Modal>
    </div>
  );
}

export default Book;
