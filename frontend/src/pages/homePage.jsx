import { useEffect } from "react";
import { useBookStore } from "../store/book.store.js";
import { Link } from "react-router-dom";
import Book from "../components/book.card.jsx";
function HomePage() {
  const { getBooks, books } = useBookStore();

  useEffect(() => {
    getBooks();
  }, []);

  // console.log(books);

  return (
    <div>
      <h1 className="text-3xl  text-center my-3 font-bold  text-blue-900 font-I ">
        ALL BOOKS 📚{" "}
      </h1>

      {/* <div className="container mx-auto p-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3"> */}
      {!books.length > 0 ? (
        <h2 className="text-2xl text-center font-semibold text-blue700 ">
          there's no books available
          <br />{" "}
          <span className="mr-4 text-3xl  font-mono text-blue-500 hover:text-blue-900  ">
            <Link to="/add-books">Add New Book 📑</Link>{" "}
          </span>{" "}
        </h2>
      ) : (
        <div className="container mx-auto p-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  gap-3">
          {books.map((book) => (
            <h1 key={book._id}>
              <Book book={book} />
            </h1>
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;
