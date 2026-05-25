import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';


const ViewMore = () => {
    let params = useParams()
    let productId = params.id
    let navigate = useNavigate()

    let [oneProduct, setOneProduct] = useState({})

    let fetchApi = async () => {
        let apidata = await axios.get(`http://localhost:4000/products/${productId}`)
        setOneProduct(apidata.data);
    }
    useEffect(() => {
        fetchApi()
    }, [])
    // console.log(oneProduct);


    let { id, title, price, description, category, image, rating } = oneProduct


    let handleDelete =()=>{
        let bool = window.confirm(`Do you want to delete this product..!?`)
        if(bool){
            axios.delete(`http://localhost:4000/products/${id}`)
            // alert('product is deleted')
            toast.success("Product is Deleted")
            Navigate(`/adminportal/products`)
        }
        else{
            // alert(`product is not deleted`)
            toast.error("Product is not deleted")
        }
    }
    let handleBack =()=>{
        navigate('/adminportal/products')
    }

    let addtoCart = ()=>{
        let bool = window.confirm(`do you want to add this product to cart`)
        if(bool){
            axios.post(`http://localhost:4000/cartitems`, oneProduct)
            alert.success(`product is added to cart`)
            navigate(`/adminportal/addcart`)
        }else{
            alert.info(`product is not added`)
        }
    }

    return (
        <div>
            <div className="viewmore">
                <div className="card">
                    <div className="image">
                        <img src={image} alt="" />
                        <div className="price"><span>{price}</span></div>

                    </div>
                    <div className="desc">
                        <button className='back' onClick={handleBack}><ArrowBackIcon/></button>
                        <div className="title">{title}</div>
                        <div className="description">{description}</div>
                        
                        <div className="cat">{category}
                             <button onClick={handleDelete}>
                                <DeleteIcon/>
                                </button>
                        <button onClick={()=>addtoCart(id)}>add-cart</button></div>
                        {/* <div className="rating">{rating.rate}</div> */}



                    </div>

                </div>
            </div>
        </div>
    )
}

export default ViewMore
