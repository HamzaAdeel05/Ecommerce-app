
'use client'
import React from 'react'
import ProductsDiv from './ProductsDiv'
import UserInformation from './UserInformation'

const MainCheckout = () => {
    return (
        <div className='lg:grid grid-cols-4   gap-2 min-h-screen  '>
            <div className="bg-linear-to-br  from-purple-700 to-red-700 ">
                <ProductsDiv />
            </div>
            <div className="col-span-3">
            <UserInformation />
                </div>   
        </div>
    )
}

export default MainCheckout