import { ShoppingCart } from 'lucide-react'
import React from 'react'

const Header = () => {
  return (
    <div className=''>
        <div className="flex  items-center text-center lg:gap-4 gap-2 lg:text-left">
            <div className="bg-linear-to-br from-purple-400 to-pink-500 w-20 h-20 flex justify-center items-center rounded-xl">
            <ShoppingCart size={40} className='text-white'/>
            </div>
            <div className="text-neutral-700 ">
                <h2 className=' font-bold text-4xl bg-linear-to-r from-purple-600 to-teal-400 bg-clip-text text-transparent'>Shopping Cart</h2>
                <p className='text-[14px] '>3 items in your cart</p>
            </div>
        </div>
    </div>
  )
}

export default Header