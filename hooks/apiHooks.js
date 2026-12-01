import {useState, useEffect} from 'react';
import {fetchData} from '../utils/fetchData';

const RESTAURANT_API = import.meta.env.VITE_RESTAURANT_API;

const useContactInfo = () => {
  const [restaurantArray, setRestaurantArray] = useState([]);

  useEffect(() => {
    const getRestaurant = async () => {
      try {
        const restaurantData = await fetchData(RESTAURANT_API);

        setRestaurantArray(restaurantData);
      } catch (error) {
        console.error('Ravintola datan hakeminen epäonnistui');
      }
    };

    getRestaurant();
  }, []);

  return {restaurantArray};
};

export {useContactInfo};
