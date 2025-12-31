import { useState } from "react";
// import useBookStore from "../store/book.store"
import { useBookStore } from "../store/book.store";
import { useNavigate } from "react-router-dom";

function AddBooks() {
  //{} this is the importing named module

  const { saveBook } = useBookStore();
  const navigate = useNavigate();
  const [newchange, setNewChange] = useState({
    titile: "",
    author: "",
    price: "",
    language: "",
    cover_URL: "",
    discription: "",
  });

  const handlechange = (event) => {
    const { name, value } = event.target;
    setNewChange((privious) => ({
      ...privious,
      [name]: value,
    }));
  };
  // console.log(newchange);

  // const handlechange = (e)=>{
  //   const {name,value}=e.target;
  //   setNewChange({...newchange,
  //     [name]:value

  //   }
  //   )
  // }

  //  const preventOnclick =(e)=>{
  //   e.preventDefault()
  //  }
  const handleSavebook = async () => {
    navigate("/");
    await saveBook(newchange);
  };
  return (
    <div>
      <div className="container p-4 mx-auto  ">
        <h1 className="text-3xl text-center mt-4 font-extrabold text-blue-900">
          Add Books📚
        </h1>

        <div>
          <div className="container flex  mt-6 flex-col gap-4  p-6 max-w[800px] mx-auto bg-blue-50 rounded-lg shadow-lg ">
            <input
              type="text"
              name="titile"
              placeholder=" book titile"
              className="text-2xl rounded p-3 bg-white "
              value={newchange.titile}
              onChange={handlechange}
            />

            <input
              type="text"
              name="author"
              placeholder="book author"
              className="text-2xl  rounded p-3 bg-white "
              value={newchange.author}
              onChange={handlechange}
            />

            <input
              type="number"
              name="price"
              placeholder=" book price"
              className="text-2xl rounded p-3  bg-white "
              value={newchange.price}
              onChange={handlechange}
            />
            <input
              type="text"
              name="language"
              placeholder=" booklanguage"
              className="text-2xl rounded bg-white  p-3"
              value={newchange.language}
              onChange={handlechange}
            />
            <input
              type="text"
              name="cover_URL"
              placeholder="enter cover_URL"
              className="text-2xl  rounded p-3 bg-white"
              value={newchange.cover_URL}
              onChange={handlechange}
            />
            {/* <textarea  text-black border-1 >
             */}
            <textarea
              type="text"
              name="discription"
              placeholder="discription of book"
              className="text-2xl bg-white rounded p-3"
              value={newchange.discription}
              onChange={handlechange}
            />

            <button
              className="bg-gradient-to-r from bg-blue-300 to-cyan-500 p-4  text-gray-700 rounded-lg"
              onClick={handleSavebook}
            >
              Add BOOK
            </button>
          </div>
        </div>
      </div>

      {/* <Modal> isOpen={true}</Modal> */}
    </div>
  );
}
export default AddBooks;
