import axios from 'axios';
import { useState, useEffect } from 'react';
import { CheckoutHeader } from './CheckoutHeader.jsx';
import { OrderSummary } from './OrderSummary.jsx'
import './CheckoutPage.css'
import { PaymentSummary } from './PaymentSummary.jsx';
export function CheckoutPage({ cart, loadCart }) {
    const [deliveryOptions, setDeliveryOptions] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState(null);
    useEffect(() => {
        const fetchCheckoutData = async () => {
            const response = await axios.get('/api/payment-summary');
            setPaymentSummary(response.data);
        }
        fetchCheckoutData();

    }, [cart]);

    useEffect(() => {
        const fetchDeliveryOptions = async () =>{
            const response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
            setDeliveryOptions(response.data);
        }
        fetchDeliveryOptions();
    }, []);


    return (
        <>
            <link rel="icon" type="image/svg+xml" href="cart-favicon.png" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <CheckoutHeader />

            <title>Checkout</title>

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />
                    <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart}/>
                </div>
            </div>
        </>
    );
}