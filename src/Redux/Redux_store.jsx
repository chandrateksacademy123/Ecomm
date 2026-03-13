import React from 'react'
import { createStore } from 'redux'



const data={
    product_ids:[],
    count:0,
    customer_status:false,
}



const Redux_store = (state=data,action) => {
  switch (action.type){
    case 'ADD':
        console.log('Redux Add')
        return {...state,product_ids:[...state.product_ids,action.product_ids],count:action.count}
    case 'login':
        return {...state,customer_status:true}
    case 'logout':
        return {...state,customer_status:false}
    default:
        return {...state}
  }
}



const Store=createStore(Redux_store)

export default Store