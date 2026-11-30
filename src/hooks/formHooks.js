import {useState} from 'react';

/**
 * Custom hook for managing form input state and handling form submission.
 *
 * @param {Function} callback Function executed upon form submission with the current form values.
 * @param {Object} [initState={}] Initial state key-value pairs for the form fields.
 *
 * @returns {Object} Object containing input state and event handlers.
 * @returns {Object} returns.inputs Current key-value pairs of the form inputs.
 * @returns {Function} returns.handleSubmit Form submit handler that prevents default submit behavior and calls the callback.
 * @returns {Function} returns.handleInputChange Change event handler for individual form inputs.
 */
const useForm = (callback, initState) => {
  const [inputs, setInputs] = useState(initState);

  const handleSubmit = (event) => {
    if (event) {
      event.preventDefault();
    }
    callback(inputs);
  };

  const handleInputChange = (event) => {
    event.persist();
    setInputs((inputs) => ({
      ...inputs,
      [event.target.name]: event.target.value,
    }));
  };

  return {
    handleSubmit,
    handleInputChange,
    inputs,
  };
};

export {useForm};
