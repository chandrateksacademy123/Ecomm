import React from 'react'

import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './Home'
import Nav from './Nav'
import Products from './Products'
import Services from './Services'
import Contact from './Contact'
import Cart from './Cart'
import Customer_login from  './Customer_login'
import Registration from './Registration'
const Index = () => {
  return (
    <div>

            <BrowserRouter>
            <Nav />
            <Routes>
                <Route path={'/'} element={<Customer_login/>}/>
                <Route path={'/reg'} element={<Registration/>} />
                <Route path={'/home'} element={<Home />} />
                <Route path={'products'} element={<Products />} />
                <Route path={'/services'} element={<Services />} />
                <Route path={'/contact'} element={<Contact />} />
                 <Route path={'/cart'} element={<Cart />} />
            </Routes>

            </BrowserRouter>
    


      
    </div>
  )
}

export default Index
