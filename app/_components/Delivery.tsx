import { Button } from '@/components/ui/button'
import { Leaf, RefreshCcwDot, Truck } from 'lucide-react'
import React from 'react'
import FreshCards from './FreshCards' 

const Delivery = () => {
    return (
        <div className='bg-yellow-200 mb-10 '>
            <div className="lg:px-40  py-10 overflow-hidden ">
                <div className="grid lg:grid-cols-2">
                    <div className="space-y-10 space-x-2 lg:text-left text-center ">
                        <h2 className='font-medium text-3xl lg:text-6xl'> <span className='text-green-600 font-extrabold'>Every</span> Product at your <span className='font-bold'>Doorstep</span> </h2>
                        <p className='text-neutral-600 font-medium text-lg'>Shipping within 7-days with Return Policy</p>
                        <Button className='bg-green-600 p-6 rounded-full '>Start Shopping</Button>
                        <Button className='bg-orange-500  p-6 rounded-full'>Join Now</Button>
                        <div className="grid lg:flex justify-center lg:justify-between">
                            <div className="flex  text-neutral-800 items-center gap-3">
                                <h2 className='font-extrabold text-4xl'>14k+</h2>
                                <p className='w-10  text-lg'>Product Varieties</p>
                            </div>
                            <div className="flex text-neutral-800 items-center gap-3">
                                <h2 className='font-extrabold text-4xl'>50k+</h2>
                                <p className='w-10  text-lg'>Happy Customers</p>
                            </div>
                            <div className="flex text-neutral-800 items-center gap-3">
                                <h2 className='font-extrabold text-4xl'>25k+</h2>
                                <p className='w-10  text-lg'>Postive reviews</p>
                            </div>

                        </div>
                    </div>
                    <div className="lg:w-100 mx-10">
                        <img src='https://png.pngtree.com/png-clipart/20240718/original/pngtree-mobile-e-commerce-application-design-png-image_15582050.png' />
                    </div>
                </div>
            </div>
            <FreshCards />

        </div>
    )
}

export default Delivery