import {useState, useEffect} from 'react';
import {useOrder} from '../../hooks/apiHooks';
import {useUserContext} from '../../hooks/contextHooks';
import UpdateStatus from './UpdateStatus';

const OrdersPage = ({selectedStatus}) => {
  const [orders, setOrders] = useState([]);

  const {user} = useUserContext();

  const {fetchAllOrdersOfRestaurant, fetchOrderByStatus, updateOrderStatus} =
    useOrder();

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

  const handleUpdateStatus = async (orderId, statusId) => {
    try {
      await updateOrderStatus(orderId, statusId);

      await fetchDisplayRestaurants();
    } catch (error) {
      console.log('Error updating order status ', error);
    }
  };

  useEffect(() => {
    if (user?.restaurant_id) {
      fetchDisplayRestaurants();
    }
  }, [selectedStatus, user?.restaurant_id]);

  console.log('selected status: ', selectedStatus);

  return (
    <div className="">
      {orders.map((order) => (
        <>
          <div>
            <h1>Tilaus #{order.order_id}</h1>
            <p>{order.status_fi}</p>
          </div>
          <p>{order.created_at}</p>
          <h2>Asiakas</h2>
          <p>{order.first_name}</p>
          <p> {order.last_name}</p>
          <p>{order.email}</p>
          <h2>Tilaus osoite</h2>
          <p>{order.delivery_address}</p>
          <div>
            <h2>Hinta</h2>
            <p>{order.total_price}</p>
          </div>
          <h2>Päivitä status</h2>
          <UpdateStatus order={order} onStatusChange={handleUpdateStatus} />
        </>
      ))}
    </div>
  );
};

export default OrdersPage;
