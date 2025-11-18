"use client"
import { ENDPOINT_URL } from '@/lib/modals/endpoint-url';
import axios from 'axios'
import React, { useEffect, useState } from 'react'

interface Type {
    _id?: string;
    title: string,
    description: string,
    image: string
}
const Categories = ({ setSelectedCat, selectedCat }: { setSelectedCat: (v: string) => void; selectedCat: string | null }) => {
    const [category, setCategory] = useState<Type[]>([]);

    const fetchCat = async () => {
        try {
            const res = await axios.get(`${ENDPOINT_URL}category`)
            console.log('res', res.data);

            setCategory(res.data)
        } catch (error) {
            console.log('Error', error);
        }

    };

    useEffect(() => {
        fetchCat()
    }, [selectedCat])

    console.log('category', category);


    return (
        <div>
            <div className="flex flex-col lg:flex-row    p-4 gap-5  overflow-auto">
                {category.map((item: Type) => (
                    <div  onClick={() => setSelectedCat(item._id ?? '')} key={item.title} className="flex lg:flex-col items-center gap-2 cursor-pointer rounded-3xl p-4 ">
                        <div className="lg:w-40 lg:h-40 w-30 h-30 flex justify-center items-center overflow-hidden rounded-full bg-gray-100">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover rounded-full"
                            />
                        </div>

                        <p className=' font-bold text-xl'>{item.title}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Categories