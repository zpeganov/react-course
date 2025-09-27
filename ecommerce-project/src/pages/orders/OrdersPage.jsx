import axios from 'axios';
import { useEffect, useState, Fragment } from 'react';
import { Header } from '../../components/Header.jsx';
import { OrdersGrid } from './OrdersGrid.jsx';
import './OrdersPage.css'

export function OrdersPage({ cart }) {
    const [orders, setOrders] = useState([]);
    useEffect(() => {
        const fetchOrders = async () => {
            const response = await axios.get('/api/orders?expand=products');
            setOrders(response.data);
        }
        fetchOrders();
    }, []);
    return (
        <>
            <link rel="icon" type="image/svg+xml" href="orders-favicon.png" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Orders</title>
            <Header cart={cart} />
            <div className="orders-page">
                <div className="page-title">Your Orders</div>
                <Header cart={cart} />
                <OrdersGrid orders={orders} />
            </div>
        </>

    );
}