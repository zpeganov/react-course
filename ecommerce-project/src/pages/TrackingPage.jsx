import axios from 'axios';
import dayjs from 'dayjs';
import { Header } from '../components/Header';
import { Link, useParams } from 'react-router';
import { useEffect, useState} from 'react';
import './TrackingPage.css';

export function TrackingPage({ cart }) {
    const [order, setOrder] = useState(null);
    const { orderId, productId } = useParams();

    useEffect( () =>{
        const fetchOrder = async () => {
            const response = await axios.get(`/api/orders/${orderId}?expand=products`);
            setOrder(response.data);
        }
        fetchOrder();
    }, [orderId]);

    if (!order) {
        return null;
    }
    const selectedProduct = order.products.find(
    (orderProducts) =>{
        if (orderProducts.productId === productId) {
            return orderProducts;
        }else{
            return null;
        }
    }
    );
    let deliveredString = 'Arriving on';
    
    const totalDeliveryTimeMs = selectedProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
    const timePassedMs = dayjs().valueOf() - order.orderTimeMs;
    let deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100;
    if (deliveryPercent > 100) {
        deliveryPercent = 100;
        deliveredString = 'Delivered on';
    }
    const isPreparing = deliveryPercent < 33;
    const isShipped = deliveryPercent >= 33 && deliveryPercent < 100;
    const isDelivered = deliveryPercent === 100;

    console.log(selectedProduct.product.name);
    return (
        <>
            <link rel="icon" type="image/svg+xml" href="tracking-favicon.png" />
            
            <Header cart={cart} />
            <title>Tracking</title>
            <div className="tracking-page">
                <div className="order-tracking">
                    <Link to="/orders" className="back-to-orders-link link-primary">
                        View all orders
                    </Link>

                    <div className="delivery-date">
                        {deliveredString} {dayjs(selectedProduct.product.estimatedDeliveryTimeMs).format('dddd, MMMM DD')}
                    </div>

                    <div className="product-info">
                       {selectedProduct.product.name}
                    </div>

                    <div className="product-info">
                        Quantity: {selectedProduct.quantity}
                    </div>

                    <img className="product-image" src={selectedProduct.product.image} />

                    <div className="progress-labels-container">
                        <div className={`progress-label ${isPreparing && 'current-status'}`}>
                            Preparing
                        </div>
                        <div className={`progress-label ${isShipped && 'current-status'}`}>
                            Shipped
                        </div>
                        <div className={`progress-label ${isDelivered && 'current-status'}`}>
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar" style ={{width: `${deliveryPercent}%`}}></div>
                    </div>
                </div>
            </div>
        </>
    );
}