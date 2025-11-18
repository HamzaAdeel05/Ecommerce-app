import { Leaf, RefreshCcwDot, Truck } from 'lucide-react'
import React from 'react'

const FreshCards = () => {
  return (
     <div className="lg:px-40 text-lg lg:flex grid mt-6">
                    <div className="bg-green-600 p-5 text-white">
                        <div className="flex gap-4 items-center">
                            <RefreshCcwDot size={50} className='' />
                            <div className="">
                                <h2 className='font-bold'>Fresh and new Products</h2>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, sunt?</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-green-900 p-5 text-white">
                        <div className="flex gap-4 items-center">
                            <Leaf size={50} className='' />
                            <div className="">
                                <h2 className='font-bold'>Fresh and new Products</h2>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, sunt?</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-orange-600 p-5 text-white">
                        <div className="flex gap-4 items-center">
                            <Truck  size={50} className='' />
                            <div className="">
                                <h2 className='font-bold'>Fresh and new Products</h2>
                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid, sunt?</p>
                            </div>
                        </div>
                    </div>
    
                </div>
    
  )
}

export default FreshCards