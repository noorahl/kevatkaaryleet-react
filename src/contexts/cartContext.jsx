import {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {useRestaurant} from './restaurantContext';

const CART_STORAGE_KEY = 'kevatkaaryle_cart';

const CartContext = createContext(null);

/**
 * Normalizes a food or restaurant identifier.
 *
 * @param {*} value - Identifier to normalize.
 * @returns {number|null} Positive integer identifier or null.
 */
function normalizeId(value) {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : null;
}

/**
 * Provides cart state and item-management actions to descendant components.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {React.ReactNode} props.children - Descendant components.
 * @returns {JSX.Element} Cart context provider.
 */
export const CartProvider = ({children}) => {
  const {selectedRestaurantId} = useRestaurant();
  const normalizedRestaurantId = normalizeId(selectedRestaurantId);

  const [cartState, setCartState] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.items)) {
          return {
            restaurantId: normalizeId(parsed.restaurantId),
            items: parsed.items,
          };
        }
      }
    } catch {
      // Ignore malformed storage
    }
    return {restaurantId: null, items: []};
  });

  // Reset cart only when switching between two known, different restaurants
  useEffect(() => {
    if (normalizedRestaurantId === null) return;

    setCartState((prev) => {
      if (prev.restaurantId === null) {
        return {
          restaurantId: normalizedRestaurantId,
          items: prev.items,
        };
      }
      if (prev.restaurantId === normalizedRestaurantId) {
        return prev;
      }
      return {
        restaurantId: normalizedRestaurantId,
        items: [],
      };
    });
  }, [normalizedRestaurantId]);

  // Persist cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartState));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartState]);

  function addItem(dish) {
    const id = normalizeId(dish?.food_id ?? dish?.id);
    if (id === null) return;

    setCartState((prev) => {
      const activeRestaurantId = normalizedRestaurantId ?? prev.restaurantId;
      const existing = prev.items.find(
        (item) => normalizeId(item.food_id) === id,
      );

      if (existing) {
        return {
          restaurantId: activeRestaurantId,
          items: prev.items.map((item) =>
            normalizeId(item.food_id) === id
              ? {...item, quantity: item.quantity + 1}
              : item,
          ),
        };
      }

      return {
        restaurantId: activeRestaurantId,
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
    const id = normalizeId(foodId);
    const step = Number(delta);
    if (id === null || !Number.isFinite(step) || step === 0) return;

    setCartState((prev) => {
      const activeRestaurantId = normalizedRestaurantId ?? prev.restaurantId;
      const existing = prev.items.find(
        (item) => normalizeId(item.food_id) === id,
      );

      if (!existing && step > 0 && dishFallback) {
        return {
          restaurantId: activeRestaurantId,
          items: [
            ...prev.items,
            {
              food_id: id,
              name_fi:
                dishFallback.name_fi ||
                dishFallback.name_eng ||
                dishFallback.name ||
                `Tuote #${id}`,
              price: Number(dishFallback.price || 0),
              quantity: step,
            },
          ],
        };
      }

      const nextItems = prev.items
        .map((item) =>
          normalizeId(item.food_id) === id
            ? {...item, quantity: item.quantity + step}
            : item,
        )
        .filter((item) => item.quantity > 0);

      return {
        restaurantId: activeRestaurantId,
        items: nextItems,
      };
    });
  }

  function removeItem(foodId) {
    const id = normalizeId(foodId);
    if (id === null) return;

    setCartState((prev) => ({
      ...prev,
      items: prev.items.filter((item) => normalizeId(item.food_id) !== id),
    }));
  }

  function clearCart() {
    setCartState({restaurantId: normalizedRestaurantId, items: []});
  }

  const totalItems = useMemo(
    () =>
      cartState.items.reduce(
        (sum, item) => sum + Number(item.quantity || 0),
        0,
      ),
    [cartState.items],
  );

  const totalPrice = useMemo(
    () =>
      cartState.items.reduce(
        (sum, item) =>
          sum + Number(item.price || 0) * Number(item.quantity || 0),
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

/**
 * Reads the cart context.
 *
 * @returns {Object} Cart items and management functions.
 * @throws {Error} When used outside CartProvider.
 */
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside a CartProvider');
  }
  return ctx;
};
