import axios from 'axios';
import { useEffect, useState } from 'react';
import { Header } from '../../components/Header';
import { ProductsGrid } from './ProductsGrid';
import { useSearchParams } from 'react-router'
import './HomePage.css'

export function HomePage({ cart, loadCart }) {
    const [searchParams] = useSearchParams();
    const search = searchParams.get('search');
    const [products, setProducts] = useState([]);


    useEffect(() => {
        const getHomeData = async () => {
            const urlPath = search ? `/api/products?search=${search}` : '/api/products';
            const response = await axios.get(urlPath);
            setProducts(response.data);
        }
        getHomeData();
    }, [search]);
    return (
        <>
            <link rel="icon" type="image/svg+xml" href="home-favicon.png" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <Header cart={cart} />
            <title>Ecommerce Project</title>
            <div className="home-page">
                {search ? <div className="search-results">Search results for "{search}"</div> : 
                <ProductsGrid products={products} loadCart={loadCart}/>
                }
            </div>
        </>

    );
}