import React, { useState,useEffect } from 'react'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
const Cart = () => {
  const state_ids=useSelector(state=>state.product_ids)

   const [product_data,setproduct]=useState([])
  const dispatch=useDispatch()
  
      const [all_prod,setprod]=useState([])
   useEffect(()=>{
      axios.get('https://fakestoreapi.com/products').then(r1=>{
        console.log(r1.data)
        // setproduct(r1.data)
        setprod(r1.data)
      })
    },[])

    const Cart_product=[]
    console.log('state id:',state_ids)
    all_prod.forEach((x)=>{
      if (state_ids.indexOf(x.id)!=-1){
        
        let count=0
        for (let y of state_ids){
          if (Number(x.id) === Number(y)){
            count++
          }
        }
        // console.log({
        //   prod_name:x.title.slice(0,20),
        //   prod_count:count,
        //   product_price:count*Number(x.price)
        // })
        Cart_product.push({
          prod_id:x.id,
          prod_name:x.title.slice(0,10),
          prod_count:count,
          description:x.description.slice(0,10),
          product_price:count*Number(x.price)
        })
      }
    })

    const remove=(p_id)=>{
        console.log(state_ids)
          let index_val=state_ids.indexOf(p_id)
          console.log(index_val,p_id)
          if (index_val!=-1){
            state_ids.splice(index_val,1)
          }
          console.log(state_ids)
          dispatch({type:'ADD',product_ids:state_ids})
    }

    const Add=(prod_id)=>{
          console.log(prod_id)
          console.log(state_ids)
          state_ids.push(prod_id)
          dispatch({type:'ADD',product_ids:state_ids,count:state_ids.length+1})
          console.log(state_ids)
    }

    
  return (
    <div>

       <main className='container'>
    <div class="py-5 text-center">
      <img class="d-block mx-auto mb-4" src="https://img.freepik.com/free-vector/woman-self-kiosk-checkout-payment-store_107791-30537.jpg?semt=ais_rp_progressive&w=740&q=80" alt="" width="92" height="77" />
      <h2>Checkout form</h2>
      <p class="lead">Below is an example form built entirely with Bootstrap’s form controls. Each required form group has a validation state that can be triggered by attempting to submit the form without completing it.</p>
    </div>

    <div class="row g-5">
      <div class="col-md-5 col-lg-4 order-md-last">
        <h4 class="d-flex justify-content-between align-items-center mb-3">
          <span class="text-primary">Your cart</span>
          <span class="badge bg-primary rounded-pill">{Cart_product.length}</span>
        </h4>
        <ul class="list-group mb-3">
        {
          Cart_product.map((x)=>  <li class="list-group-item d-flex justify-content-between lh-sm">
            <div>
              <h6 class="my-0">{x.prod_name}..<sup>{x.prod_count}</sup></h6>
              <small class="text-muted">{x.description}..</small>
            </div>
            <span onClick={()=>remove(x.prod_id)} className='btn btn-danger'>-</span>
            <span onClick={()=>Add(x.prod_id)}  className='btn btn-success'>+</span>
            <span class="text-muted">{x.product_price}</span>
          </li>)
        }
        
         
         
          <li class="list-group-item d-flex justify-content-between">
            <span>Total </span>
            <strong>{Cart_product.map(x=>x.product_price).reduce((x,y)=>Number(x)+Number(y),0)}</strong>
          </li>
        </ul>

       
      </div>
      <div class="col-md-7 col-lg-8">
        <h4 class="mb-3">Billing address</h4>
        <form class="needs-validation" novalidate>
          <div class="row g-3">
            <div class="col-sm-6">
              <label for="firstName" class="form-label">First name</label>
              <input type="text" class="form-control" id="firstName" placeholder="" value="" required />
              <div class="invalid-feedback">
                Valid first name is required.
              </div>
            </div>

            <div class="col-sm-6">
              <label for="lastName" class="form-label">Last name</label>
              <input type="text" class="form-control" id="lastName" placeholder="" value="" required />
              <div class="invalid-feedback">
                Valid last name is required.
              </div>
            </div>

            

            <div class="col-12">
              <label for="email" class="form-label">Email <span class="text-muted">(Optional)</span></label>
              <input type="email" class="form-control" id="email" placeholder="you@example.com" />
              <div class="invalid-feedback">
                Please enter a valid email address for shipping updates.
              </div>
            </div>

            <div class="col-12">
              <label for="address" class="form-label">Address</label>
              <input type="text" class="form-control" id="address" placeholder="1234 Main St" required />
              <div class="invalid-feedback">
                Please enter your shipping address.
              </div>
            </div>

            <div class="col-12">
              <label for="address2" class="form-label">Address 2 <span class="text-muted">(Optional)</span></label>
              <input type="text" class="form-control" id="address2" placeholder="Apartment or suite" />
            </div>

            <div class="col-md-5">
              <label for="country" class="form-label">Country</label>
              <select class="form-select" id="country" required>
                <option value="">Choose...</option>
                <option>United States</option>
              </select>
              <div class="invalid-feedback">
                Please select a valid country.
              </div>
            </div>

            <div class="col-md-4">
              <label for="state" class="form-label">State</label>
              <select class="form-select" id="state" required>
                <option value="">Choose...</option>
                <option>California</option>
              </select>
              <div class="invalid-feedback">
                Please provide a valid state.
              </div>
            </div>

            <div class="col-md-3">
              <label for="zip" class="form-label">Zip</label>
              <input type="text" class="form-control" id="zip" placeholder="" required />
              <div class="invalid-feedback">
                Zip code required.
              </div>
            </div>
          </div>

          <hr class="my-4" />

         

          <h4 class="mb-3">Payment</h4>

          <div class="my-3">
            <div class="form-check">
              <input id="credit" name="paymentMethod" type="radio" class="form-check-input" checked required />
              <label class="form-check-label" for="credit">COD</label>
            </div>
           
          </div>

          

           
          <hr class="my-4" />

          <button class="w-100 btn btn-primary btn-lg" type="submit">Continue to checkout</button>
        </form>
      </div>
    </div>
   
  </main>

      
    </div>
  )
}

export default Cart
