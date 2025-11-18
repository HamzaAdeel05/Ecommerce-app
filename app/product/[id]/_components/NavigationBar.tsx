import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, ShoppingCart } from 'lucide-react'
import React from 'react'
import { FaHome, FaPage4, FaPagelines, FaPhone } from 'react-icons/fa'
import { FaCartShopping } from 'react-icons/fa6'
import { MdOutlineContactPage } from 'react-icons/md'

const NavigationBar = () => {
    return (
        <div className='p-6  bg-black overflow-hidden '>
            <div className="flex justify-between gap-2 lg:gap-5 items-center">

                <div className="flex lg:gap-4 gap-2 items-center ">
                    <div className="bg-linear-to-br from-purple-600 to-blue-200 lg:w-10 w-12 h-10 lg:h-10 flex justify-center items-center rounded-2xl">
                    <ShoppingCart  className='text-white ' />
                    </div>
                    <h1 className='font-bold text-[10px] lg:text-xl text-white '>Ecommerce App</h1>
                </div>

               
                <div className='flex gap-1'>
                    <Button><FaHome /><span  className='sm:flex gap-5 hidden'> Home</span></Button>
                    <Button ><MdOutlineContactPage  /><span  className='sm:flex gap-5 hidden'>Pages</span></Button>
                    <Button ><FaCartShopping/><span  className='sm:flex gap-5 hidden'> Cart</span></Button>
                    <Button ><FaPhone /> <span  className='sm:flex gap-5 hidden'>Contact us</span></Button>
                </div>

            </div>
        </div>
    )
}

export default NavigationBar