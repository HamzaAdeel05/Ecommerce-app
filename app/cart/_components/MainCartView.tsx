import React from 'react'
import Header from './Header'
import CartProducts from './CartProducts'
import PriceTag from './PriceTag'
import NavigationCart from './NavigationCart'


const MainCartView = () => {
    return (
        <div className="">
            <div className="fixed w-full ">
            <NavigationCart />
            </div>
            <div className='lg:px-40 px-5 py-30 bg-neutral-100 space-y-4'>

                <Header />
                <CartProducts />
                <PriceTag />
            </div>
        </div>
    )
}

export default MainCartView