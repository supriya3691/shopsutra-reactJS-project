import React, { useEffect, useState } from 'react'
import axios from 'axios'
// import DeleteIcon from '@mui/icons-material/Delete';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import DescriptionIcon from '@mui/icons-material/Description';
import { useNavigate } from 'react-router-dom';

const Products = () => {
  let[products, setProducts] =useState([])
  let navigate= useNavigate();

  let fetchApi =async ()=>{
    let respData = await axios.get(`http://localhost:4000/products`)
    setProducts(respData.data)
  }
  useEffect (()=>{
    fetchApi()
  },[])


  let handleViewMore = (products) =>{
    navigate(`/adminportal/viewmore/${productId}`)
  }


  let filterCat = ["All", "men's clothing", "women's clothing", "electronics", "jewelery"]
  let[categoryData, setCategoryData] = useState([])

  let handleFilter = (e) =>{
    let btnText = e.target.innerText;

    let filterdArray = products.filter((elem) =>{
      return(elem.category === btnText)
    })
    if(btnText === 'All'){
      setCategoryData(products);
    }else{
      setCategoryData(filterdArray);
    }
  }

  // console.log(products)
  return (
    <div>
      <div className="products">
        <div className="header">
          <h1>products</h1>
          <button onClick={() =>navigate(`/adminportal/addproducts`)}>Add-Product</button>
        </div>
        <div>
          {filterCat.map((elem, index) =>{
            return(
              <li key={index}>
                <button onClick={handleFilter}>{elem}</button>
              </li>
            )
          })}
        </div>
        
        <div className='container'>
          {categoryData.map((elem, index) =>{
            let{id,title,image,category}=elem
            // console.log(title);


            let handleViewMore = (productId)=>{
              navigate(`/adminportal/viewmore/${productId}`)
            }
            return(
              <div className='card' key={index}>
                <div className="cat" >{category}</div>
                <div className="image"><img src={image} alt="no image" /></div>
                <div className="title">{title}</div>
                <div className="btns">
                  <button className='view' onClick={()=>handleViewMore(id)}>view</button>
                  <button>
                    <FavoriteBorderIcon/>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Products
