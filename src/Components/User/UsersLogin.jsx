import { Email } from '@mui/icons-material';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const UsersLogin = () => {
    // let [pass, setpass] = useState(true);
    // let [users, setusers] = useState([])
    let [formData, setFoemData] = useState({
        email: "",
        password: ""

    })
    // let featchApi = async () => {
    //     let respData = await axios.get(`http://localhost:4000/users`)
    //     setusers(respData.data);

    // }
    // useEffect(() => {
    //     featchApi()
    // }, [])

    // let allUsersEmail = users.map(elem => elem.email)
    // console.log(allUsersEmail);
    // let allUsersPassword = users.map(elem => elem.password)


     let navigate=useNavigate()

    let handleInput = (e) => {
        let key = e.target.name
        let val = e.target.value
        // console.log(key,val);
        setFoemData({
            ...formData,
            [key]: val
        })

    }
    let handleSubmit = (e) => {
        e.preventDefault()
        // console.log(formData);
        let {email,password}=formData

        // creating Credentials
        let credentials={
            user_mail:"user@gmail.com",
            userPass:"user@123"
        }
        let{user_mail,userPass}=credentials
        if(email===user_mail){
            if(password===userPass){
                navigate('/userportal')
            }else{
                alert(`password invalied`)
            }
        }else{
            alert(`email invalied`)
        }

    //     let{email,password}=formData
    //    let emailIndex=allUsersEmail.indexOf(formData.email);
    //    let pswdIndex=allUsersPassword.indexOf(formData.password);

    //    console.log(emailIndex,pswdIndex);

    }


    return (
        <>
            <div className='users-login'>
                <h2>Users-Login Page</h2>
                <form action="" onSubmit={handleSubmit}>
                    <input type="text"
                        placeholder='enter email Address'
                        name='email'
                        onChange={handleInput}
                        value={formData.email}

                    />
                    <input type="password" placeholder='Enter Password'
                        name='password'
                        onChange={handleInput}
                        value={formData.password}

                    />
                    <div>

                        <button >Users Login</button>

                    </div>

                </form>

            </div>
        </>
    );
}

export default UsersLogin;