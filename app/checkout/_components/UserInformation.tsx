"use client"
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Form } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useCartContext } from '@/context/CardContext'
import axios from 'axios'
import React, { useState } from 'react'

const UserInformation = () => {
    const { cartItems } = useCartContext()
    const [userInformation, setUserInformation] = useState({
        name: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        code: '',
    })

    const handleSubmit = async (e: any) => {

        try {
            const { data } = await axios.post("/api/order", {
                userInformation,
                cartItems,
            });

            if (data.success) {
                alert("Order placed successfully!");
            } else {
                alert("Error placing order: " + data.message);
            }
        } catch (error: any) {
            console.error(error);
            alert("Something went wrong!");
        }
    };



    return (
        <div>
            <form onSubmit={handleSubmit}>
                <Card className='p-10 space-y-2 min-h-screen'>
                    {/* <Form  > */}
                    <h1 className='font-bold text-3xl text-gray-700'>User Information</h1>
                    <div className="grid grid-cols-2 gap-10 p-4">

                        <div className="space-y-3">
                            <Label className='text-lg'>
                                Name
                            </Label>
                            <Input value={userInformation.name} onChange={(e) => setUserInformation({ ...userInformation, name: e.target.value })} placeholder='e.g Hamza' />
                        </div>
                        <div className="space-y-3">
                            <Label className='text-lg'>
                                Phone Number
                            </Label>
                            <Input value={userInformation.phone} onChange={(e) => setUserInformation({ ...userInformation, phone: e.target.value })} placeholder='0323589039' />
                        </div>
                        <div className="space-y-3">
                            <Label className='text-lg'>
                                Address
                            </Label >
                            <Input value={userInformation.address} onChange={(e) => setUserInformation({ ...userInformation, address: e.target.value })} placeholder='House number/street number etc' />
                        </div>
                        <div className="space-y-3">
                            <Label className='text-lg'>
                                City
                            </Label>
                            <Input value={userInformation.city} onChange={(e) => setUserInformation({ ...userInformation, city: e.target.value })} placeholder='e.g Karachi' />
                        </div>
                        <div className="space-y-3">
                            <Label className='text-lg'>
                                State/Province
                            </Label>
                            <Input value={userInformation.state} onChange={(e) => setUserInformation({ ...userInformation, state: e.target.value })} placeholder='e.g Sindh' />
                        </div>
                        <div className="space-y-3">
                            <Label className='text-lg'>
                                Postal code
                            </Label>
                            <Input value={userInformation.code} onChange={(e) => setUserInformation({ ...userInformation, code: e.target.value })} placeholder='*****' />
                        </div>
                    </div>
                    <h1 className='font-bold text-3xl text-gray-700 mb-10'>Card Information</h1>
                    <div className='grid grid-cols-2 justify-center items-center gap-10'>
                        <div className="space-y-3">
                            <Label>
                                Card Number
                            </Label>
                            <Input placeholder='***********' />
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="space-y-3">
                                <Label>Expiry Date</Label>
                                <Input />
                            </div>
                            <div className="space-y-3">
                                <Label>CVV</Label>
                                <Input />
                            </div>
                        </div>
                        <div className="space-y-3">
                            <Label className=''>
                                Account Holder Name
                            </Label>
                            <Input placeholder='Name..' />
                        </div>

                        <div className="flex justify-between">
                            <div className="space-y-3">
                                <Label>Location</Label>
                                <Input type='search' />
                            </div>
                            <div className="space-y-3">
                                <Label>Zip Code</Label>
                                <Input />
                            </div>
                        </div>
                    </div>
                    <Button type='submit' className='p-8 bg-purple-600'>Confirm Order</Button>
                    {/* </Form> */}
                </Card>
            </form>

        </div>
    )
}

export default UserInformation