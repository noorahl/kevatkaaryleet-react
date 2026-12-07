import StatusOrderFilter from '../components/admin/StatusOrderFilter';
import OrdersPage from '../components/admin/OrdersPage';
import {useState} from 'react';

const OrdersView = () => {
  const [selectedStatus, setSelectedStatus] = useState('');

  return (
    <>
      <h1>Tilaukset</h1>
      <StatusOrderFilter onStatusChange={setSelectedStatus} />
      <OrdersPage selectedStatus={selectedStatus} />
    </>
  );
};

export default OrdersView;
