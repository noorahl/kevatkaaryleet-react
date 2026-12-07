import {useEffect, useState} from 'react';
import {fetchData} from '../utils/fetchData.js';
import {data, useNavigate} from 'react-router';
import {useUserContext} from './contextHooks';

const AUTH_API = import.meta.env.VITE_AUTH_API;

const ADMIN_AUTH_API = import.meta.env.VITE_ADMIN_AUTH_API;

const RESTAURANT_API = import.meta.env.VITE_RESTAURANT_API;

const ANNOUNCEMENT_API = import.meta.env.VITE_ANNOUNCEMENT_API;

const MENU_API = import.meta.env.VITE_MENU_API;

const USER_API = import.meta.env.VITE_USER_API;

const ORDER_API = import.meta.env.VITE_ORDER_API;

const STATUS_API = import.meta.env.VITE_STATUS_API;

const DISCOUNT_API = import.meta.env.VITE_DISCOUNT_API;

/**
 * Custom hook containing authentication-related API operations.
 *
 * @returns {{
 * postUsernameCheck: (username: String) => Promise<Boolean>,
 * postLogin: (inputs: object) => Promise<Object>,
 * postRegister: (inputs: object) => Promise<object>,
 * }}
 */
const useAuth = () => {
  const navigation = useNavigate();

  const postUsernameCheck = async (username) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({username}),
    };

    const usernameAvailable = await fetchData(
      AUTH_API + '/usernameExists',
      fetchOptions,
    );

    return usernameAvailable.available;
  };

  const postLogin = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };

    const loginResult = await fetchData(AUTH_API + '/login', fetchOptions);

    localStorage.setItem('token', loginResult.token);

    navigation('/');

    return loginResult;
  };

  const postRegister = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };

    const registerResults = await fetchData(
      AUTH_API + '/register',
      fetchOptions,
    );

    localStorage.setItem('token', registerResults.token);

    return registerResults;
  };

  const postAdminLogin = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };

    const loginResult = await fetchData(
      ADMIN_AUTH_API + '/login',
      fetchOptions,
    );

    localStorage.setItem('token', loginResult.token);

    return loginResult;
  };

  return {postUsernameCheck, postLogin, postRegister, postAdminLogin};
};

/**
 * Custom hook containing user and admin-related API operations.
 *
 * @returns {{
 * getUserByToken: (token: String) => promise<Object>
 * getAdminByToken: (token: String) => promise<Object>
 * }}
 */
const useUser = () => {
  const getUserByToken = async (token) => {
    const data = {
      method: 'GET',
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };

    return await fetchData(AUTH_API + '/me', data);
  };

  const getAdminByToken = async (token) => {
    const data = {
      method: 'GET',
      headers: {
        Authorization: 'Bearer ' + token,
      },
    };

    return await fetchData(ADMIN_AUTH_API + '/me', data);
  };

  const updateUserData = async (token, userId, userData) => {
    const data = {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
      body: JSON.stringify(userData),
    };

    return await fetchData(USER_API + '/updateUser/' + userId, data);
  };

  return {getUserByToken, getAdminByToken, updateUserData};
};

/**
 * Custom hook for for managing restaurant contact information.
 *
 * @returns {{
 * restaurantArray: Array<Object>,
 * restaurant: Object | null,
 * putRestaurant: (id: Number, inputs: Object) => Promise<Object>
 * }}
 */

const useRestaurant = () => {
  const [restaurantArray, setRestaurantArray] = useState([]);
  const [restaurant, setRestaurant] = useState(null);

  const {user} = useUserContext();
  const restaurantId = user?.restaurant_id;

  useEffect(() => {
    const getRestaurants = async () => {
      try {
        const restaurantData = await fetchData(RESTAURANT_API);
        setRestaurantArray(restaurantData.data);
      } catch (error) {
        console.error('Ravintola datan haku epäonnistui');
      }
    };

    getRestaurants();
  }, []);

  useEffect(() => {
    if (!restaurantId) return;

    const getRestaurant = async () => {
      try {
        const restaurantData = await fetchData(
          RESTAURANT_API + '/' + restaurantId,
        );

        setRestaurant(restaurantData.data);
      } catch (error) {
        console.error('Ravintolan haku epäonnistui');
      }
    };

    getRestaurant();
  }, [restaurantId]);

  const putRestaurant = async (restaurantId, inputs) => {
    const fetchOptions = {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };

    return await fetchData(RESTAURANT_API + '/' + restaurantId, fetchOptions);
  };

  return {restaurantArray, restaurant, putRestaurant};
};

/**
 * Custom hook for managing restaurant announcements.
 *
 * @returns {{
 *   announcementArray: Array<Object>,
 *   deleteAnnouncement: (id: Number) => Promise<void>,
 *   postAnnouncement: (inputs: Object) => Promise<void>
 * }}
 */

const useAnnouncement = () => {
  const [announcementArray, setAnnouncementArray] = useState([]);
  const {user} = useUserContext();
  const restaurantId = user?.restaurant_id;

  useEffect(() => {
    if (!restaurantId) return;

    const getAnnouncement = async () => {
      try {
        const AnnouncementData = await fetchData(
          ANNOUNCEMENT_API + '/' + restaurantId,
        );
        setAnnouncementArray(AnnouncementData.data);
      } catch (error) {
        console.error('Tiedote datan haku epäonnistui');
      }
    };

    getAnnouncement();
  }, [restaurantId]);

  const deleteAnnouncement = async (id) => {
    const fetchOptions = {
      method: 'DELETE',
    };

    await fetchData(ANNOUNCEMENT_API + '/' + id, fetchOptions);

    setAnnouncementArray(
      announcementArray.filter(
        (announcement) => announcement.announcement_id !== id,
      ),
    );
  };

  const postAnnouncement = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };

    await fetchData(ANNOUNCEMENT_API + '/' + restaurantId, fetchOptions);

    const announcements = await fetchData(
      ANNOUNCEMENT_API + '/' + restaurantId,
    );

    setAnnouncementArray(announcements.data);
  };
  return {announcementArray, deleteAnnouncement, postAnnouncement};
};

/**
 * Custom hook for managing restaurant menu items.
 *
 * @returns {{
 *   menuArray: Array<Object>,
 *   deleteMenu: (foodId: Number) => Promise<void>,
 *   postMenu: (formData: FormData) => Promise<void>,
 *   putMenu: (foodId: Number, formData: FormData) => Promise<void>
 * }}
 */

const useMenu = () => {
  const [menuArray, setMenuArray] = useState([]);
  const {user} = useUserContext();
  const restaurantId = user?.restaurant_id;

  useEffect(() => {
    if (!restaurantId) return;

    const getMenu = async () => {
      try {
        const menuData = await fetchData(MENU_API + '/' + restaurantId);

        setMenuArray(menuData.data);
      } catch (error) {
        console.error('Menu datan haku epäonnistui');
      }
    };

    getMenu();
  }, [restaurantId]);

  const deleteMenu = async (foodId) => {
    const fetchOptions = {
      method: 'DELETE',
    };

    await fetchData(
      MENU_API + '/' + restaurantId + '/food/' + foodId,
      fetchOptions,
    );

    setMenuArray(menuArray.filter((food) => food.food_id !== foodId));
  };

  const postMenu = async (formData) => {
    const fetchOptions = {
      method: 'POST',
      body: formData,
    };

    await fetchData(MENU_API + '/' + restaurantId, fetchOptions);

    const foods = await fetchData(MENU_API + '/' + restaurantId);

    setMenuArray(foods.data);
  };

  const putMenu = async (foodId, formData) => {
    const fetchOptions = {
      method: 'PUT',
      body: formData,
    };

    await fetchData(MENU_API + '/food/' + foodId, fetchOptions);
  };
  return {menuArray, deleteMenu, postMenu, putMenu};
};

/**
 * Custom hook for managing restaurant discounts.
 *
 * @returns {{
 * discountArray: Array<Object>,
 * deleteDiscount: (id: Number) => Promise<void>,
 * postDiscount: (inputs: Object) => Promise<void>
 * }}
 */

const useDiscount = () => {
  const [discountArray, setDiscountArray] = useState([]);
  const {user} = useUserContext();
  const restaurantId = user?.restaurant_id;

  useEffect(() => {
    if (!restaurantId) return;

    const getDiscount = async () => {
      try {
        const discountData = await fetchData(DISCOUNT_API + '/' + restaurantId);

        setDiscountArray(discountData.data);
      } catch (error) {
        console.error('Alennus datan haku epäonnistui');
      }
    };

    getDiscount();
  }, [restaurantId]);

  const deleteDiscount = async (id) => {
    try {
      await fetchData(DISCOUNT_API + '/' + id, {
        method: 'DELETE',
      });

      setDiscountArray((prev) =>
        prev.filter((discount) => discount.discount_id !== id),
      );
    } catch (error) {
      console.error('Alennuksen poisto epäonnistui');
    }
  };

  const postDiscount = async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };

    await fetchData(DISCOUNT_API + '/' + restaurantId, fetchOptions);

    const discounts = await fetchData(DISCOUNT_API + '/' + restaurantId);

    setDiscountArray(discounts.data);
  };

  return {discountArray, deleteDiscount, postDiscount};
};

const useOrder = () => {
  const fetchOrderByStatus = async (restauranId, statusId) => {
    const response = await fetchData(
      ORDER_API + '/restaurant/' + restauranId + '/status/' + statusId,
    );

    return response.data;
  };

  const fetchAllOrdersOfRestaurant = async (restauranId) => {
    const response = await fetchData(ORDER_API + '/restaurant/' + restauranId);

    return response.data;
  };

  const updateOrderStatus = async (orderId, statusId) => {
    const fetchOptions = {
      method: 'PUT',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({statusId}),
    };

    await fetchData(ORDER_API + '/updateStatus/' + orderId, fetchOptions);
  };

  return {fetchOrderByStatus, fetchAllOrdersOfRestaurant, updateOrderStatus};
};

const useStatus = () => {
  const fetchStatus = async () => {
    return await fetchData(STATUS_API + '/');
  };

  return {fetchStatus};
};

export {
  useAuth,
  useUser,
  useRestaurant,
  useAnnouncement,
  useMenu,
  useOrder,
  useStatus,
  useDiscount,
};
