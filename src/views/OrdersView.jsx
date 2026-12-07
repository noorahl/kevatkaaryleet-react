import StatusOrderFilter from '../components/admin/StatusOrderFilter';
import OrdersPage from '../components/admin/OrdersPage';
import {useState} from 'react';

const OrdersView = () => {
  const [selectedStatus, setSelectedStatus] = useState('');

  return (
    <>
      <StatusOrderFilter onStatusChange={setSelectedStatus} />
      <OrdersPage selectedStatus={selectedStatus} />
    </>
  );
};

export default OrdersView;
