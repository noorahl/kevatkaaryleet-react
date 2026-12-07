import {useStatus} from '../../hooks/apiHooks';
import {useState, useEffect} from 'react';

/**
 * Displays a dropdown for filtering orders by status.
 *
 * @param {Object} props - Component props.
 * @param {Function} props.onStatusChange - Callback triggered when the selected status changes.
 * @returns {JSX.Element} The order status filter dropdown.
 */
const StatusOrderFilter = ({onStatusChange}) => {
  const [statuses, setStatuses] = useState([]);

  const {fetchStatus} = useStatus();

  /**
   * Fetches available order statuses and updates the statuses state.
   */
  const getSelectStatusOptions = async () => {
    try {
      const data = await fetchStatus();

      console.log('fetched statuses: ', data);

      setStatuses(data);
    } catch (error) {
      console.log('Error fetching status: ', error);
    }
  };

  /**
   * Fetches order statuses when the component mounts.
   */
  useEffect(() => {
    getSelectStatusOptions();
  }, []);

  return (
    <>
      <select
        onChange={(event) => onStatusChange(event.target.value)}
        className="font-bold border rounded p-2 mt-2.5"
      >
        <option value="">Kaikki tilaukset</option>
        {statuses.map((status) => (
          <option key={status.order_status_id} value={status.order_status_id}>
            {status.status_fi}
          </option>
        ))}
      </select>
    </>
  );
};

export default StatusOrderFilter;
