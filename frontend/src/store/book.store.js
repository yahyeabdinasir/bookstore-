import { create } from "zustand";

export const useBookStore = create((set) => ({
  books: [],
  setBooks: (books) => set({ books }),
  getBooks: async () => {
    try {
      const fetchingBooks = await fetch("http://localhost:3000/api/books");
      const data = await fetchingBooks.json();
      set({ books: data.data });
    } catch (error) {
      console.log("Failed to fetch books:", error);
    }
  },
  saveBook: async (newchange) => {
    if (
      !newchange.titile ||
      !newchange.author ||
      !newchange.price ||
      !newchange.language ||
      !newchange.discription
    ) {
      return {
        sucess: false,
        message: "fill all field ",
      };
    }
    const res = await fetch("http://localhost:3000/api/books", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newchange),
    });

    const data = await res.json();
    set((state) => ({ books: [...state.books, data.data] }));
    return { sucess: "true", message: "booksaved suucessfully " };
  },

  deleteBook: async (bookId) => {
    const res = await fetch(`http://localhost:3000/api/books/${bookId}`, {
      method: "DELETE",
    });
    const data = await res.json();
    if (!data.success) return { success: false, message: data.message };
    set((state) => ({
      books: state.books.filter((book) => book._id !== bookId),
    }));

    return { success: true, message: data.message };
  },
}));
