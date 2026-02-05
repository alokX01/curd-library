import React, { useEffect, useState } from "react";
import { bookBaseUrl } from "../../axiosinstance";
import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";

const Home = () => {

  const [bookForm , setBookForm] = useState({
    _id:"",
    BookName:"",
    BookTilte:"",
    Author:"",
    SellingPrice:"",
    PublishDate:""
  });

  const [bookList , setBookList] = useState([]);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleFormChange = (e) =>{
    const { name, value } = e.target;
    setBookForm((prev)=>({
      ...prev,
      [name]: value
    }));
  };

  const getAllBookList = async () => {
    try {
      const { data } = await bookBaseUrl.get("booklists");
      setBookList(data?.bookList);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(()=>{
    getAllBookList();
  },[]);

  const handleSubmit = async() => {
    try {
      if(
        !bookForm.BookName ||
        !bookForm.BookTilte ||
        !bookForm.Author ||
        !bookForm.SellingPrice ||
        !bookForm.PublishDate
      ){
        alert("All fields are required");
        return;
      }

      if(isUpdating){
        const { data } = await bookBaseUrl.put("/updatebook", bookForm);
        if(data?.Success){
          alert(data?.Message);
          setIsUpdating(false);
        }
      } else {
        const { data } = await bookBaseUrl.post("/addbook", bookForm);
        if(data?.Success){
          alert(data?.Message);
        }
      }

      setBookForm({
        _id:"",
        BookName:"",
        BookTilte:"",
        Author:"",
        SellingPrice:"",
        PublishDate:""
      });

      getAllBookList();

    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async(id)=>{
    try {
      const { data } = await bookBaseUrl.post("deletebook", { Id:id });
      if(data?.Success){
        alert(data?.Message);
        getAllBookList();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = (data) =>{
    setBookForm({
      _id: data?._id,
      BookName: data?.BookName,
      BookTilte: data?.BookTilte,
      Author: data?.Author,
      SellingPrice: data?.SellingPrice,
      PublishDate: data?.PublishDate
    });
    setIsUpdating(true);
  };

  return (
    <div className="px-5 min-h-[calc(100vh-60px)] py-4 font-medium">

      {/* FORM */}
      <div className="w-full grid grid-cols-6 gap-4 items-end">

        <div className="flex flex-col gap-1">
          <label>Book Name</label>
          <input
            type="text"
            className="border rounded px-2 py-1"
            name="BookName"
            value={bookForm.BookName}
            onChange={handleFormChange}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label>Book Title</label>
          <input
            type="text"
            className="border rounded px-2 py-1"
            name="BookTilte"
            value={bookForm.BookTilte}
            onChange={handleFormChange}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label>Author</label>
          <input
            type="text"
            className="border rounded px-2 py-1"
            name="Author"
            value={bookForm.Author}
            onChange={handleFormChange}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label>Selling Price</label>
          <input
            type="text"
            className="border rounded px-2 py-1"
            name="SellingPrice"
            value={bookForm.SellingPrice}
            onChange={handleFormChange}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label>Publish Date</label>
          <input
            type="date"
            className="border rounded px-2 py-1"
            name="PublishDate"
            value={bookForm.PublishDate}
            onChange={handleFormChange}
          />
        </div>

        {/* SUBMIT BUTTON */}
        <div className="flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            SUBMIT
          </button>
        </div>

      </div>

      {/* TABLE */}
      <div className="w-full mt-10 overflow-x-auto">
        <table className="w-full border-collapse">

          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 text-left">Book Name</th>
              <th className="px-4 py-2 text-left">Book Title</th>
              <th className="px-4 py-2 text-left">Author</th>
              <th className="px-4 py-2 text-left">Selling Price</th>
              <th className="px-4 py-2 text-left">Publish Date</th>
              <th className="px-4 py-2 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {bookList?.map((book)=>(
              <tr key={book._id} className="border-b">
                <td className="px-4 py-2">{book.BookName}</td>
                <td className="px-4 py-2">{book.BookTilte}</td>
                <td className="px-4 py-2">{book.Author}</td>
                <td className="px-4 py-2">{book.SellingPrice}</td>
                <td className="px-4 py-2">{book.PublishDate}</td>
                <td className="px-4 py-2">
                  <div className="flex gap-3 items-center">
                    <FaEdit
                      className="text-green-600 cursor-pointer"
                      onClick={() => handleUpdate(book)}
                    />
                    <MdDeleteForever
                      className="text-red-500 cursor-pointer"
                      onClick={() => handleDelete(book._id)}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default Home;
