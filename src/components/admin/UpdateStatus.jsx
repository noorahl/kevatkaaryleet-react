import {useStatus} from '../../hooks/apiHooks';
import {useState, useEffect} from 'react';

const UpdateStatus = ({order, onStatusChange}) => {
  const [statuses, setStatuses] = useState([]);

  const {fetchStatus} = useStatus();

  const getSelectStatusOptions = async () => {
    try {
      const data = await fetchStatus();

      setStatuses(data);
    } catch (error) {
      console.log('Error fetching status: ', error);
    }
  };

  useEffect(() => {
    getSelectStatusOptions();
  }, []);

  return (
    <>
      <select
        value={order.status_id}
        onChange={(event) =>
          onStatusChange(order.order_id, Number(event.target.value))
        }
        className="border rounded p-2"
      >
        {statuses.map((status) => (
          <option key={status.order_status_id} value={status.order_status_id}>
            {status.status_fi}
          </option>
        ))}
      </select>
    </>
  );
};

export default UpdateStatus;
