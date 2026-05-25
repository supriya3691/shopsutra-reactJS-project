
import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Addausers = () => {
    let[formdate,setformData]=useState({
      username:"",
      contactnum:"",
      email:"",
      password:"",
      dateofbirth:"",
      todaydate:""

    })
    let navigate=useNavigate()

    let handleInput=(e)=>{
       let key=e.target.name
       let val=e.target.value
    //    console.log(key,val);
    setformData({
        ...formdate,
        [key]:val
    })  

    }
    let handleSubmit=(e)=>{
        e.preventDefault()
        // console.log(formdate);
        axios.post(`http://localhost:4000/users`,formdate)
        alert("user login success ")
        window.location.reload
        
    }
    let handlebutton=()=>{
        navigate(`/Adminportal/showusers`)
    }

    return (
        <>
            <div className='add-user'>
                <h1>user registration form</h1>
                    <button onClick={handlebutton}>show users</button>
                <div className='formbox'>
                    <form action="" onSubmit={handleSubmit}>
                        <input type="text"
                            placeholder='enter user name'
                            name='username'
                            value={formdate.username}
                            onChange={handleInput}
                        />
                        <input type="tel"
                            pattern='[6-9]{1}[0-9]{9}'
                            placeholder='enter the contact number'
                            name='contactnum'
                            value={formdate.contactnum}
                            onChange={handleInput}

                        />
                        <input type="email"
                            placeholder='enter a email-address'
                            name='email'
                            value={formdate.email}
                            onChange={handleInput}
                        />
                        <input type="password"
                            placeholder='enter a password'
                            name='password'
                            value={formdate.password}
                            onChange={handleInput}
                        />
                        <input type="d0b"
                            placeholder='enter  your date of birth'
                            name='dateofbirth'
                            value={formdate.dateofbirth}
                            onChange={handleInput}
                        />
                        <input type="date"
                            placeholder='enter a date' 
                            name='todaydate'
                            value={formdate.todaydate}
                            onChange={handleInput}
                            
                            />
                            <button>submit</button>


                    </form>
                </div>

            </div>

        </>
    );
}

export default Addausers;