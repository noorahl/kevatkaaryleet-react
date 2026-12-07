import {useStatus} from '../../hooks/apiHooks';
import {useState, useEffect} from 'react';

const StatusOrderFilter = ({onStatusChange}) => {
  const [statuses, setStatuses] = useState([]);

  const {fetchStatus} = useStatus();

  const getSelectStatusOptions = async () => {
    try {
      const data = await fetchStatus();

      console.log('fetched statuses: ', data);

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
