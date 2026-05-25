import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Admin = () => {
  const[formdata, setFormData] =useState({email:"", password:""})
  const [err, setErr]=useState("")

  let handleInput =(e) =>{
    let key = e.target.name
    let val = e.target.value
    console.log(key, val);

    //todo: updating the input values 
    setFormData({
      ...formdata,
      [key] : val
    })
    // console.log(e.target.name, e.target.value);
  }


  let navigate = useNavigate() //usenavigate is a hook used to navigate 
  let handleSubmit =(e)=>{
    e.preventDefault()
    // console.log(formdata);
    //todo: destructuring of formdata which is controlled the values fron input field
    let {email, password}=formdata


    //todo: create credentials object to store email & password
    let credentials ={
      admin_mail:"admin@gmail.com",
      admin_pass:"admin@123"
    }
    //todo: destructuring the credentials object
    let{admin_mail, admin_pass} = credentials

    //todo:check inputvalues & credentials are matching 
    let errDesign ={
      color:"red",
      textAlign:"right"
    }
    if(email ===admin_mail){
      if(password === admin_pass){
        // alert('welcome')
        setErr('')
        navigate('/adminportal')
        toast.success('loading success')
        localStorage.setItem("user", JSON.stringify(credentials))
      }
      else{
        setErr(<h3 style={errDesign}>'password is invalid'</h3>)
        toast.error('password is invalid')
      }

    }
    else{
      setErr(<h3 style={errDesign}>email is invalid</h3>)
      toast.error('Email is invalid')
    }
  }

  return (
    <div className='admin-login'>

      <form action="" onSubmit={handleSubmit}>
        <h3>admin login</h3>
        <input 
        type="email" 
        placeholder='enter email'
        name='email'
        onChange={handleInput}
        value={formdata.email}
        required
        
        />
        <input 
        type="password" 
        placeholder='enter password'
        onChange={handleInput}
        name='password'
        value={formdata.password}
         />

         <div>{err}</div>



        <button>admin login</button>
      </form>
    </div>
  )
}

export default Admin
