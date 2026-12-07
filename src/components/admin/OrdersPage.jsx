import {useState, useEffect} from 'react';
import {useOrder} from '../../hooks/apiHooks';
import {useUserContext} from '../../hooks/contextHooks';
import UpdateStatus from './UpdateStatus';

/**
 * Displays restaurant orders and allows the restaurant to update their status.
 *
 * @param {Object} props - Component props.
 * @param {string} props.selectedStatus - Selected order status filter.
 * @returns {JSX.Element} The restaurant orders page.
 */
const OrdersPage = ({selectedStatus}) => {
  const [orders, setOrders] = useState([]);

  const {user} = useUserContext();

  const {fetchAllOrdersOfRestaurant, fetchOrderByStatus, updateOrderStatus} =
    useOrder();

  /**
   * Fetches restaurant orders, optionally filtered by the selected status.
   * Updates the orders state with the fetched data.
   */
  const fetchDisplayRestaurants = async () => {
    try {
      const restaurantId = user.restaurant_id;

      const data =
        selectedStatus === ''
          ? await fetchAllOrdersOfRestaurant(restaurantId)
          : await fetchOrderByStatus(restaurantId, selectedStatus);

      console.log('orders: ', data);

      setOrders(data);
    } catch (error) {
      console.log('Error fetching orders: ', error);
    }
  };

  /**
   * Updates an order's status and refreshes the displayed orders.
   *
   * @param {number|string} orderId - The order ID.
   * @param {number|string} statusId - The new status ID.
   */
  const handleUpdateStatus = async (orderId, statusId) => {
    try {
      await updateOrderStatus(orderId, statusId);

      await fetchDisplayRestaurants();
    } catch (error) {
      console.log('Error updating order status ', error);
    }
  };

  /**
   * Fetches orders when the selected status or restaurant ID changes.
   */
  useEffect(() => {
    if (user?.restaurant_id) {
      fetchDisplayRestaurants();
    }
  }, [selectedStatus, user?.restaurant_id]);

  console.log('selected status: ', selectedStatus);

  return (
    <>
      {orders.map((order) => (
        <div
          className={`p-5 mt-5 rounded-4xl ${orders.length > 0 ? 'bg-[#f4901a]' : ''}`}
        >
          <div key={order.order_id}>
            <div className="flex justify-between pt-2.5">
              <h1 className="font-bold text-xl">Tilaus #{order.order_id}</h1>
              <p>{order.status_fi}</p>
            </div>
            <p className="pb-2">
              {new Date(order.created_at).toLocaleDateString('fi-FI')}{' '}
              {new Date(order.created_at).toLocaleTimeString('fi-FI', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </p>

            <h2 className="font-bold">Asiakas</h2>
            <p>{order.user_id && 'User ID:' + order?.user_id}</p>
            <p>{order.first_name}</p>
            <p> {order.last_name}</p>
            <p>{order.email}</p>
            <h2>Tilaus osoite</h2>
            <p>{order.delivery_address}</p>

            <div className="flex justify-between pt-2.5">
              <h2 className="font-bold">Hinta</h2>
              <p className="font-bold">{order.total_price}</p>
            </div>

            <h2 className="font-bold pt-2.5 pb-1">Päivitä status</h2>
            <UpdateStatus order={order} onStatusChange={handleUpdateStatus} />
          </div>
        </div>
      ))}
    </>
  );
};

export default OrdersPage;
