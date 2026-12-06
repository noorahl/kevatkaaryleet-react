import {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {useRestaurant} from './restaurantContext';

const CART_STORAGE_KEY = 'kevatkaaryle_cart';

const CartContext = createContext(null);

export const CartProvider = ({children}) => {
  const {selectedRestaurantId} = useRestaurant();

  const [cartState, setCartState] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.items)) {
          return {
            restaurantId: parsed.restaurantId ?? selectedRestaurantId,
            items: parsed.items,
          };
        }
      }
    } catch {
      // Ignore malformed storage
    }
    return {restaurantId: selectedRestaurantId, items: []};
  });

  // Reset cart if user switches restaurants
  useEffect(() => {
    setCartState((prev) => {
      if (Number(prev.restaurantId) === Number(selectedRestaurantId)) {
        return prev;
      }
      return {restaurantId: selectedRestaurantId, items: []};
    });
  }, [selectedRestaurantId]);

  // Persist cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartState]);

  function addItem(dish) {
    const id = dish.food_id ?? dish.id;
    setCartState((prev) => {
      const existing = prev.items.find(
        (item) => Number(item.food_id) === Number(id),
      );
      if (existing) {
        return {
          ...prev,
          items: prev.items.map((item) =>
            Number(item.food_id) === Number(id)
              ? {...item, quantity: item.quantity + 1}
              : item,
          ),
        };
      }

      return {
        restaurantId: selectedRestaurantId,
        items: [
          ...prev.items,
          {
            food_id: id,
            name_fi:
              dish.name_fi || dish.name_eng || dish.name || `Tuote #${id}`,
            price: Number(dish.price || 0),
            quantity: 1,
          },
        ],
      };
    });
  }

  function changeQuantity(foodId, delta, dishFallback = null) {
    setCartState((prev) => {
      const existing = prev.items.find(
        (item) => Number(item.food_id) === Number(foodId),
      );

      if (!existing && delta > 0 && dishFallback) {
        return {
          restaurantId: selectedRestaurantId,
          items: [
            ...prev.items,
            {
              food_id: foodId,
              name_fi:
                dishFallback.name_fi ||
                dishFallback.name_eng ||
                dishFallback.name ||
                `Tuote #${foodId}`,
              price: Number(dishFallback.price || 0),
              quantity: delta,
            },
          ],
        };
      }

      const nextItems = prev.items
        .map((item) =>
          Number(item.food_id) === Number(foodId)
            ? {...item, quantity: item.quantity + delta}
            : item,
        )
        .filter((item) => item.quantity > 0);

      return {...prev, items: nextItems};
    });
  }

  function removeItem(foodId) {
    setCartState((prev) => ({
      ...prev,
      items: prev.items.filter(
        (item) => Number(item.food_id) !== Number(foodId),
      ),
    }));
  }

  function clearCart() {
    setCartState({restaurantId: selectedRestaurantId, items: []});
  }

  const totalItems = useMemo(
    () => cartState.items.reduce((sum, item) => sum + item.quantity, 0),
    [cartState.items],
  );

  const totalPrice = useMemo(
    () =>
      cartState.items.reduce(
        (sum, item) => sum + Number(item.price || 0) * item.quantity,
        0,
      ),
    [cartState.items],
  );

  return (
    <CartContext.Provider
      value={{
        items: cartState.items,
        totalItems,
        totalPrice,
        addItem,
        changeQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return ctx;
};
