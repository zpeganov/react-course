import axios from 'axios';
import { useState } from 'react';
import { formatMoney } from '../../utils/money.js';

export function CartItemDetails({ cartItem, loadCart }) {
    const [isUpdating, setIsUpdating] = useState(false);
    const [quantity, setQuantity] = useState(cartItem.quantity);
    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${cartItem.productId}`);
        await loadCart();
    }
    const updateQuantity = async () => {
        axios.put(`/api/cart-items/${cartItem.productId}`, {
            quantity: Number(quantity)
        });
        await loadCart();
        setIsUpdating(false);
    }

    return (
        <div className="cart-item-details">
            <div className="product-name">
                {cartItem.product.name}
            </div>
            <div className="product-price">
                {formatMoney(cartItem.product.priceCents)}
            </div>
            <div className="product-quantity">
                {isUpdating ? (
                    <input type="text" value = {quantity}className="cart-text-box" onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                            updateQuantity();
                        }
                        else if (event.key === 'Escape') {
                            setIsUpdating(false);
                            setQuantity(cartItem.quantity);
                        }
                    }} onChange ={(event) =>{
                        setQuantity(event.target.value);
                    }} />
                ) : (
                    <span>
                        Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                    </span>
                )}
                <span className="update-quantity-link link-primary" onClick = {() =>{
                    if(isUpdating) {
                        updateQuantity();
                    }
                    setIsUpdating(!isUpdating);
                    
                }}>
                    Update
                </span>
                <span className="delete-quantity-link link-primary"
                onClick = {deleteCartItem}>
                    Delete
                </span>
            </div>
        </div>



    );
}