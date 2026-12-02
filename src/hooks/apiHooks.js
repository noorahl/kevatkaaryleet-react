import {useState, useEffect} from 'react';
import {fetchData} from '../utils/fetchData';

const RESTAURANT_API = import.meta.env.VITE_RESTAURANT_API;

/**
 * Custom hook for fetching restaurant data from the API.
 *
 * @returns {{restaurantArray: Array<Object>}} Object containing
 * an array of restaurant data.
 */

const useRestaurant = () => {
  const [restaurantArray, setRestaurantArray] = useState([]);

  useEffect(() => {
    const getRestaurant = async () => {
      try {
        const restaurantData = await fetchData(RESTAURANT_API);

        setRestaurantArray(restaurantData.data);
      } catch (error) {
        console.error('Ravintola datan haku epäonnistui');
      }
    };

    getRestaurant();
  }, []);

  return {restaurantArray};
};

export {useRestaurant};
