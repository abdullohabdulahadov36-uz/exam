import { useState } from "react";
import { toast } from "react-toastify";


function CreateProduct() {
  const [title, setTitle] = useState()
  const [price, setPrice] = useState()
  const [description, setdDescription] = useState()


  const handleSubmit = (e) =>{
    e.preventDefault()

    if(!title || !price || !image) {
      toast.error("Iltimos, barcha maydonni to'ldiring!")
      return
    }

    const newProduct = {
      id: Date.now,
      title,
      price: Number(price),
      image
    }


    onAdd(newProduct)
   
    

    setTitle()
    setPrice()
    setImage()
  }



  return <div>
    <form className="mt-12 border-xl flex flex-col ml-90 pt-12 py-12 text-xl rounded-sm px-8 bg-amber-100 gap-12" onSubmit={handleSubmit}>
      <input className="bg-white px-12 py-5" type="text" placeholder="Mahsulot nomi" value={title} onChange={(e) => setTitle(e.target.value)}/>
      <input className="bg-white px-12 py-5" type="number" placeholder="Mahsulot narxi" value={price} onChange={(e) => setPrice(e.target.value)}/>
      <input className="bg-white px-12 py-5" type="text" placeholder="Mahsulot haqida ma'lumot" value={description} onChange={(e) => setdDescription(e.target.value)}/>
      <button type="submit" className="rounded-sm text-white bg-blue-400 px-4 py-2 cursor-pointer">Qo'shish</button>
    </form>
  </div>;
}

export default CreateProduct;
