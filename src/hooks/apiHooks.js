import {useEffect, useState} from 'react';
import {fetchData} from '../utils/fetchData.js';
import {data, useNavigate} from 'react-router';

const AUTH_API = import.meta.env.VITE_AUTH_API;

const ADMIN_AUTH_API = import.meta.env.VITE_ADMIN_AUTH_API;

const RESTAURANT_API = import.meta.env.VITE_RESTAURANT_API;

const USER_API = import.meta.env.VITE_USER_API;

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
      method: 'POST',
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

export {useAuth, useUser, useRestaurant};
