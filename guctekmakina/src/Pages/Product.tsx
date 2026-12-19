import React from 'react'
import Products from '../components/Products'

export default function Product() {
  return (
    <div>
      <h1 className='text-center md:text-start text-xl md:text-2xl lg:text-3xl font-bold text-orange-600 mt-6 mb-3 px-4'>
  Ürünler
</h1>

      <Products></Products>
    </div>
  
  )
}
