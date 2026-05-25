import axios from 'axios'
import React, { useEffect, useState } from 'react'

const ShowUsers =  () => {
  const [users, setUsers] =useState([])


  let fetchApi = async ()=>{
    try{
      let respData = await axios.get("http://localhost:4000/users")
      setUsers(respData.data)
    }catch{
      console.log('not fetching')
    }finally{
      console.log(`completed`)
    }
  }
  useEffect(()=>{
    fetchApi()
  },[])
  return (
    <div>
      <h1>Users log-in Data Table</h1>
      <div>
        <table border='1'>
          <thead>
            <th>USERNAME</th>
            <th>CONTACT</th>
            <th>EMAIL</th>
            <th>PASSWORD</th>
            <th>DOB OF BIRTH</th>
            <th>DATE</th>
            <th>ID</th>
          </thead>
          <tbody>
            {users.map((user)=>{
              return(
                <tr key={users.id}>
                  <td>{user.username}</td>
                  <td>{user.contactnum}</td>
                  <td>{user.email}</td>
                  <td>{user.password}</td>
                  <td>{user.dateofbirth}</td>
                  <td>{user.todaydate}</td>
                  <td>{user.id}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ShowUsers
