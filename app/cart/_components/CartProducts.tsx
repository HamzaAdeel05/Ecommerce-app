"use client"
import { Card } from '@/components/ui/card'
import { useCartContext } from '@/context/CardContext'; 
import { Minus, Plus } from 'lucide-react';
import React from 'react'

const CartProducts = () => {
   const {cartItems,incrementQty,decrementQty} = useCartContext()
  
   
    return (
        <div className='p-4 space-y-4'>
            {cartItems.map((items) => (
                <Card key={items.image} className='p-6'>
                    <div className="flex gap-6">
                        <div className=" lg:w-40 rounded-2xl lg:border-2 flex justify-center items-center">
                            <img className=' ' src={items.image} />
                        </div>
                        <div className="flex justify-center items-center w-full ">

                            <div className="flex justify-between  items-center w-full ">
                                <div className="space-y-10">
                                    <p className='font-bold lg:text-lg text-[14px]'>{items.name}</p>
                                    <div className="bg-neutral-700 rounded-2xl flex w-fit p-2 lg:p-4 gap-4">
                                        <Minus  onClick={() => decrementQty(items.id)} className='text-white' />
                                        <p className='text-white'>{items.qty}</p>
                                        <Plus  onClick={() => incrementQty(items.id)} className='text-white
                                        ' />
                                    </div>
                                </div>
                                <p className='font-bold text-xl lg:text-2xl'>${items.price * items.qty}</p>
                            </div>
                        </div>
                    </div>
                </Card>
            ))}

        </div>
    )
}

export default CartProducts