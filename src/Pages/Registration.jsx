import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Registration = () => {
    const nav=useNavigate()

        const [Customer,setcustomer]=useState({
            Fullname:'',
            Mobile:'',
            Username:'',
            Password:'',
        })

        const submitform=(e)=>{
            e.preventDefault()
            localStorage.setItem('FullName',Customer.Fullname)
            localStorage.setItem('Mobile',Customer.Mobile)
            localStorage.setItem('Username',Customer.Username)
            localStorage.setItem('Password',Customer.Password)
            nav('/')
        }


  return (
    <div>

         <div className='col-6 offset-3 border border-2 rounded rounded-5 p-5 mt-5'>
                <center><h4>Customer Registration</h4></center>
            <form onSubmit={submitform}>
                <div class="mb-3">
                    <label for="exampleInputEmail1" class="form-label">Full Name</label>
                    <input type="text" name='Fullname' onChange={(e)=>setcustomer({...Customer,[e.target.name]:e.target.value})} class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                  
                </div>
                <div class="mb-3">
                    <label for="exampleInputEmail1" class="form-label">Mobile</label>
                    <input type="text" name='Mobile' onChange={(e)=>setcustomer({...Customer,[e.target.name]:e.target.value})} class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                </div>
                <div class="mb-3">
                    <label for="exampleInputEmail1" class="form-label">User Name</label>
                    <input type="text" name='Username' onChange={(e)=>setcustomer({...Customer,[e.target.name]:e.target.value})} class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                  
                </div>
                <div class="mb-3">
                    <label for="exampleInputPassword1" class="form-label">Password</label>
                    <input type="password" name='Password' onChange={(e)=>setcustomer({...Customer,[e.target.name]:e.target.value})} class="form-control" id="exampleInputPassword1" />
                </div>
              <div className='text-center'>
                <button type="submit" class="btn btn-primary">Submit</button>
                </div>
                <p className='text-center'>Go to Login Page <Link to={'/'}>Click Here</Link></p>
                </form>
            </div>
      
    </div>
  )
}

export default Registration
