import React, { useState,useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
const Customer_login = () => {

    
        const nav=useNavigate()
        const dispatch=useDispatch()
        const [login_data,set_data]=useState({
            Username:'',
            Password:''
        })

        useEffect(()=>{
                    dispatch({type:'logout'})
        })

        const Fullname=localStorage.getItem('FullName')
        const Mobile=localStorage.getItem('Mobile')
        const Username=localStorage.getItem('Username')
        const Password=localStorage.getItem('Password')

        const login_submit=(e)=>{
            e.preventDefault()
            if (String(login_data.Username)===String(Username) & String(login_data.Password)===String(Password)){
                alert('Login Successfully Done!')
                    dispatch({type:'login'})
                    nav('/home')
            }
        }



  return (
    <div>
            <div className='col-6 offset-3 border border-2 rounded rounded-5 p-5 mt-5'>
                <center><h4>Customer Login</h4></center>
            <form onSubmit={login_submit}>
                <div class="mb-3">
                    <label for="exampleInputEmail1" class="form-label">User Name</label>
                    <input type="text" name='Username' onChange={(e)=>set_data({...login_data,[e.target.name]:e.target.value})} class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                  
                </div>
                <div class="mb-3">
                    <label for="exampleInputPassword1" class="form-label">Password</label>
                    <input type="password" name='Password' onChange={(e)=>set_data({...login_data,[e.target.name]:e.target.value})}  class="form-control" id="exampleInputPassword1" />
                </div>
              <div className='text-center'>
                <button type="submit" class="btn btn-primary">Submit</button>
                </div>
                <p className='text-center'>Go to Registration Page <Link to={'/reg'}>Click Here</Link></p>
                </form>
            </div>
      
    </div>
  )
}

export default Customer_login
