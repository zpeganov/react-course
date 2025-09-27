import { OrderDetailsGrid } from './OrderDetailsGrid.jsx';
import { OrderHeader } from './OrderHeader';
import { Fragment } from 'react';

export function OrdersGrid({ orders }) {
    return (
        <div className="orders-grid">
            {orders.map((order) => {
                return (
                    <Fragment key={order.id}>
                    <div className="order-container">
                        <OrderHeader order={order} />
                        <OrderDetailsGrid order={order} />
                    </div>
                    </Fragment>
                )
            })}
          

        </div>

    );
}