import {createContext, useContext, useState} from 'react';

const RestaurantContext = createContext(null);

export const RestaurantProvider = ({children}) => {
  const [selectedRestaurantId, setSelectedRestaurantId] = useState(1);

  return (
    <RestaurantContext.Provider
      value={{selectedRestaurantId, setSelectedRestaurantId}}
    >
      {children}
    </RestaurantContext.Provider>
  );
};

export const useRestaurant = () => {
  const ctx = useContext(RestaurantContext);
  if (!ctx) {
    throw new Error('useRestaurant must be used inside a RestaurantProvider');
  }
  return ctx;
};
