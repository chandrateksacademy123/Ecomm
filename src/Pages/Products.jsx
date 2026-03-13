import axios from 'axios'
import React, { useState } from 'react'

import {useEffect} from 'react'
import { useDispatch, useSelector } from 'react-redux'

const Products = () => {

    const State_id=useSelector(state=>state.product_ids)
    console.log('product id :',State_id)
    const dispatch=useDispatch()

    const [product_data,setproduct]=useState([])

    const [all_prod,setprod]=useState([])

    useEffect(()=>{
      axios.get('https://fakestoreapi.com/products').then(r1=>{
        console.log(r1.data)
        setproduct(r1.data)
        setprod(r1.data)
      })
    },[])

    const prod_cat=[]
    all_prod.map(x=>{
      // console.log(x.category)
      if (prod_cat.indexOf(String(x.category)) === -1){
        prod_cat.push(String(x.category))
      }
    })
    console.log(prod_cat)

    // let arr1=[1,2,3,1,2,3,1,2,3]
    // let output=[]

    // for (let x of arr1){
    //     if (output.indexOf(x) == -1){
    //       output.push(x)
    //     }
    // }

    const get_prods=(x)=>{
          // console.log(x)
          let filter_prod=all_prod.filter((y)=>String(y.category) === String(x))
          setproduct(filter_prod)
    }


    const Add=(prod_id)=>{
          console.log(prod_id,prod_id.length)
          dispatch({type:'ADD',product_ids:prod_id,count:State_id.length+1})
    }

  



  return (
    <div>
          <div className='row mt-5'>
              <div className='col-3'>
                    <ul className='category'>
                      {prod_cat.map((x)=>
                      <li onClick={()=>get_prods(x)}>{x}</li>
                      )}
                      
                     
                    </ul>
              </div>
              <div className='col-9'>
                <div className='row'>
                      {
                        product_data.map((x)=> <div className='col-4 mb-3'>
                          <div class="card">
                          <img style={{width:'100%',height:'200px'}} src={x.image} class="card-img-top" alt="..." />
                          <div class="card-body">
                            <h5 class="card-title">{x.title.slice(0,15)}...</h5>
                            <p class="card-text">{x.description.slice(0,50)}...</p>
                          </div>
                         
                          <div class="card-body">
                            <span className='float-start' >Price: {x.price} rs</span>
                            <button onClick={()=>Add(x.id)} class="btn btn-success float-end">ATC</button>
                          </div>
                        </div>
                    </div>)
                      }
                   
                    

                    
                  </div>
              </div>
          </div>
      
    </div>
  )
}

export default Products
