import dayjs from 'dayjs';

export function DeliveryDate({ orderProduct }) {
    return (
        <div className="product-delivery-date">
            Arriving on: {dayjs(orderProduct.estimatedDeliveryTimeMs).format('MMMM D')}
        </div>
    );
}