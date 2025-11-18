"use client"
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { useCartContext } from '@/context/CardContext' 
import { Separator } from '@radix-ui/react-separator'
import { ShoppingBag, Tag } from 'lucide-react'
import Link from 'next/link'
import Buttons from './Buttons'

const PriceTag = () => {
    const {getSubtotal,getTax,getTotal} = useCartContext()
    return (
        <div className='p-4'>
            <Card className='p-8'>
                <div className="flex gap-2">
                    <Tag />
                    <h2>Order Summary</h2>
                </div>
                <div className="space-y-4">
                    <div className="flex justify-between">
                        <p className='font-bold text-gray-700 lg:text-xl'>Subtotal</p>
                        <p className='text-gray-500'>${getTotal().toFixed(2)}</p>
                    </div>
                    <div className="flex justify-between">
                        <p className='font-bold text-gray-700 lg:text-xl'>Tax(10%)</p>
                        <p className='text-gray-500'>${getTax().toFixed(2)}</p>
                    </div>
                    <div className="flex justify-between">
                        <p className='font-bold text-gray-700 lg:text-xl'>Shipping</p>
                        <p className='font-bold text-green-500'>FREE</p>
                    </div>

                    <Separator className="border  border-dotted border-neutral-400" />
                    <div className="flex justify-between">
                        <p className='font-bold  text-xl lg:text-2xl'>Total</p>
                        <p className='text-2xl font-bold bg-linear-to-br from-purple-600 to-blue-400 bg-clip-text text-transparent'>${getSubtotal().toFixed(2)}</p>
                    </div>
                   <Buttons />
                </div>
            </Card>
        </div>
    )
}

export default PriceTag