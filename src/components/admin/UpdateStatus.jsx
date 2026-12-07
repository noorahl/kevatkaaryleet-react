import {useStatus} from '../../hooks/apiHooks';
import {useState, useEffect} from 'react';

/**
 * Displays a dropdown for updating an order's status.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.order - The order to update.
 * @param {Function} props.onStatusChange - Callback triggered when the order status changes.
 * @returns {JSX.Element} The order status dropdown.
 */
const UpdateStatus = ({order, onStatusChange}) => {
  const [statuses, setStatuses] = useState([]);

  const {fetchStatus} = useStatus();

  /**
   * Fetches available order statuses and updates the statuses state.
   */
  const getSelectStatusOptions = async () => {
    try {
      const data = await fetchStatus();

      setStatuses(data);
    } catch (error) {
      console.log('Error fetching status: ', error);
    }
  };

  /**
   * Fetches available order statuses when the component mounts.
   */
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
