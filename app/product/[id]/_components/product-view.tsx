'use client'
import { Button } from '@/components/ui/button';
import { Card, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ENDPOINT_URL } from '@/lib/modals/endpoint-url';
import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FaCcMastercard, FaCcPaypal, FaCcVisa } from 'react-icons/fa';
import { GoPackageDependencies } from 'react-icons/go';
import NavigationBar from './NavigationBar';
import { useCartContext } from '@/context/CardContext';
import Link from 'next/link';

interface Ptype {
    name: string,
    image: string,
    description: string,
    price: number,
    id: string
    _id: string
}

export default function ProductView({ productId }: { productId: string }) {

    const [singleProduct, setSingleProduct] = useState<Ptype>()

    const getPRoductById = async () => {
        try {
            const res = await axios.get(`${ENDPOINT_URL}/product?productId=${productId}`);

            setSingleProduct(res.data)
        } catch (error) {
            console.log('Error:', error);
        }
    };

    useEffect(() => {
        getPRoductById()
    }, [
        productId
    ])
    console.log('SingleProduct', singleProduct);
    const { addToCart } = useCartContext();
    return (
        <div className="">
            <div className="fixed w-full ">

                <NavigationBar />
            </div>
            <div className='lg:px-20 py-30 px-5'>
                {!singleProduct ? (
                    <p>Loading product...</p>
                ) : (
                    <div className="">
                        <Card className='p-6 lg:grid grid-cols-2'>
                            <div className="w-full flex justify-center  p-4 rounded-2xl">
                                <img src={singleProduct.image} />
                                <Separator orientation='vertical' />
                            </div>
                            <div className="px-10 py-4 space-y-8">
                                <h1 className='font-extrabold text-5xl'>{singleProduct.name}</h1>

                                <h2 className='font-bold text-xl'>Description:</h2>
                                <p className='font-medium text-gray-500'>{singleProduct.description}</p>
                                <p className='text-4xl font-bold text-center lg:text-left'>${singleProduct.price}</p>
                                <div className="flex gap-4 w-full">
                                    <Button className='bg-purple-500 hover:opacity-50 w-[50%] py-6 '
                                        onClick={() => addToCart({
                                            id: singleProduct.id || singleProduct._id,
                                            name: singleProduct.name,
                                            price: singleProduct.price,
                                            qty: 1, // initial quantity
                                            image: singleProduct.image,
                                        })}
                                    >Add to cart</Button>
                                    <Button onClick={() => addToCart({
                                        id: singleProduct.id || singleProduct._id,
                                        name: singleProduct.name,
                                        price: singleProduct.price,
                                        qty: 1, // initial quantity
                                        image: singleProduct.image,
                                    })} variant={'outline'} className=' text-purple-500 w-[50%] py-6 border-purple-500 hover:bg-purple-500 hover:text-white' asChild><Link href='/checkout'> Buy now </Link></Button>
                                </div>
                                <p className='text-gray-500 cursor-pointer underline '>Delivery and conditions</p>
                                <h3 className='font-bold text-lg text-center lg:text-left'>Secure your payment guarantee.</h3>
                                <div className="flex gap-6 justify-center">
                                    <FaCcVisa className='text-yellow-400' size={40} />
                                    <FaCcMastercard className='text-orange-500' size={40} />
                                    <FaCcPaypal className='text-blue-500' size={40} />
                                </div>
                                <Card className=''>
                                    <div className='flex gap-4 font-bold items-center px-4 text-xl'>
                                        <GoPackageDependencies className='' />
                                        Return
                                    </div>
                                    <div className="px-4 ">

                                        <p className='text-gray-700'>You have 60 days to return the item(s) using any of the following method</p>
                                        <ul className="list-disc list-inside text-gray-600 space-y-1 mt-5">
                                            <li>Free store return</li>
                                            <li>Free return via USPS Dropoff Service</li>
                                        </ul>
                                    </div>
                                    <div className='p-4'>
                                        <div className="bg-purple-500 px-4 py-2 text-white font-bold rounded-xl flex justify-center">
                                            Our Locations📍
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </Card>
                    </div>
                )
                }
            </div >
        </div >
    )
}
