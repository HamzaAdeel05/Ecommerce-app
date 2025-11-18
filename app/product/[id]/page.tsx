import React from 'react'
import ProductView from './_components/product-view';
import Cart from '../../_components/Cart';


type pageProps = {
    params: { id: string };
};
export default async function page({ params }: pageProps) {

    const ProductId = (await params).id

    return (
        <div>
            <ProductView productId={ProductId} />
            <div className="fixed bottom-10 right-5">
                <Cart />
            </div>
        </div>
    )
}
