import { Order } from './Order.jsx';

export function OrderDetailsGrid({ order, loadCart }) {
        return (
            <div className="order-details-grid">
                {order.products.map((orderProduct) => {
                    return (
                        <Order key={orderProduct.product.id} order={order} orderProduct={orderProduct} loadCart={loadCart} />

                    );
                })}

            </div>

        );
    }