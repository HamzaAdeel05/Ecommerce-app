import { Card } from '@/components/ui/card'
import { useCartContext } from '@/context/CardContext' 
import React from 'react'

const ProductsDiv = () => {
    const {cartItems} = useCartContext()
    return (
        <div className='p-8'>
            <div className='p-4 space-y-4'>
                {cartItems.map((items) => (
                    <Card key={items.image} className='p-4'>
                        <div className="flex gap-6">
                            <div className=" lg:w-25 h-25 rounded-2xl lg:border-2 flex justify-center items-center">
                                <img className='w-full h-full ' src={items.image} />
                            </div>
                            <div className="flex justify-center items-center w-full ">

                                <div className="flex justify-between  items-center w-full ">
                                    <div className="space-y-10">
                                        <p className='font-bold lg:text-[16px] text-[14px]'>{items.name}</p>
                                     
                                    </div>
                                    <p className='font-bold text-xl lg:text-lg'>${items.price * items.qty}</p>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}

            </div>
        </div>
    )
}

export default ProductsDiv