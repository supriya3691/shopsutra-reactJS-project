// import React, { useState } from 'react'

// const AddProduct = () => {
//   let[formData, setFormData]= useState({
//     title:"",
//     price:"",
//     description:"",
//     category:"",
//     image:"",
//     rating:{
//       rate:0,
//       count:0
//     }
//   })
//   return (
//     <div>
//       <div className="add-products">
//         <h1>Add products</h1>
//         <div className="formbox">
//           <form className='form'>
//             <input type="text" placeholder='Enter Title Name'/>
//             <input type="text" placeholder='Enter Price'/>
//             <input type="text" placeholder='Enter Description'/>

//             <select className='option'>
//               <option value="">--select category</option>
//               <option value="men's clothing">mens clothing</option>
//               <option value="women's clothing">womens's clothing</option>
//               <option value="electronics">Electronuics</option>
//               <option value="jewelery">Jewelery</option>
//             </select>
//             <input type="text" placeholder='enter image url'/>
//             <input type="text" placeholder='enter rating'/>
//             <input type="text" placeholder='enter count'/>
//             <button>Add Product</button>
//           </form>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default AddProduct

//----------------------------------------->>>>>>>>>>>>>>

import axios from "axios";
import React, { useState } from "react";

const AddProducts = () => {
  let [formData, setFormData] = useState({
    title: "",
    price: undefined,
    description: "",
    category: "",
    image: "",
    rating: {
      rate: undefined,
      count: undefined,
    },
  });

  let handleChange = (e) => {
    let { name , value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  let handleRating = (e) => {
    let { name , value } = e.target;

    setFormData({
      ...formData,
      rating: {
        ...formData.rating,
        [name]:value,
      }
    })
  }
  let handleAdd = (e) => {
    e.preventDefault();
    // console.log(formData)
    axios.post(`http://localhost:4000/products`, formData)
    alert.success(`product is added`)
  }
  
  return (
    <>
      <div className="add-products">
        <h1>Add Products</h1>
        <div className="formbox">
          <form className="form" action="" onSubmit={handleAdd}>
            <div className="inputfields">
              <input 
                  type="text" 
                  placeholder="Enter Title" 
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  />
              <input 
                  type="text" 
                  placeholder="Enter Price" 
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  />
              <input 
                  name="text"
                  placeholder="Enter Description" 
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  />
              <select 
                  className="option"
                  name="category" 
                  value={formData.category}
                  onChange={handleChange}
                  >
                <option value="">---Select Category---</option>
                <option value="men's clothing">Mens Clothing</option>
                <option value="women's clothing">Womens Clothing</option>
                <option value="electronics">Electronics</option>
                <option value="jewelery">Jewellery</option>
              </select>
              <input 
                  type="text" 
                  placeholder="Enter Image URL" 
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  />
              <input 
                  type="text" 
                  placeholder="Enter Rating" 
                  name="rate"
                  value={formData.rating.rate}
                  onChange={handleRating}
                  />
              <input 
                  type="text" 
                  placeholder="Enter Count" 
                  name="count"
                  value={formData.rating.count}
                  onChange={handleRating}
                  />
              
            </div>

            <div className="btn">
                <button >Add Product</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddProducts;