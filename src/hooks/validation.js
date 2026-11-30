/**
 * Custom hook containing form validation functions.
 *
 * @returns {{
 *   validateLogin: (inputs: object) => object,
 *   validateRegister: (inputs: object) => object
 * }}
 */
const useValidate = () => {
  const validateLogin = (inputs) => {
    const errors = {};

    if (!inputs.loginUsername.trim()) {
      errors.loginUsername = 'Käyttäjänimi vaaditaan';
    }

    if (!inputs.loginPassword.trim()) {
      errors.loginPassword = 'Salasana vaaditaan';
    }
    return errors;
  };

  const validateRegister = (inputs) => {
    const errors = {};

    if (!inputs.registerUsername.trim()) {
      errors.registerUsername = 'Käyttäjänimi vaaditaan';
    } else if (
      inputs.registerUsername.trim().length < 3 ||
      inputs.registerUsername.trim().length > 20
    ) {
      errors.registerUsername = 'Käyttäjänimen on oltava 3 - 20 merkkiä pitkä';
    }

    if (!inputs.registerEmail.trim()) {
      errors.registerEmail = 'Sähköposti vaaditaan';
    }

    if (!inputs.registerPassword.trim()) {
      errors.registerPassword = 'Salasana vaaditaan';
    } else if (inputs.registerPassword.trim().length < 8) {
      errors.registerPassword =
        'Salasanan pitää olla vähintään 8 merkkiä pitkä';
    }

    return errors;
  };

  return {validateLogin, validateRegister};
};

export {useValidate};
