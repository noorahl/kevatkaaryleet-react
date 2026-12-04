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

  const validateUpdateUser = (inputs) => {
    const errors = {};

    if (
      inputs.username &&
      (inputs.updateUsername.trim().length < 3 ||
        inputs.updateUsername.trim().length > 20)
    ) {
      errors.updateUsername = 'Käyttäjänimen on oltava 3 - 20 merkkiä pitkä';
    }

    if (inputs.updatePassword && inputs.updatePassword.trim().length < 8) {
      errors.updatePassword = 'Salasanan pitää olla vähintään 8 merkkiä pitkä';
    }

    if (
      inputs.updateEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inputs.updateEmail)
    ) {
      errors.updateEmail = 'Anna oikea sähköposti';
    }

    if (
      (inputs.updateName && !inputs.updateLastname) ||
      (!inputs.updateName && inputs.updateLastname)
    ) {
      errors.updateName = 'Pitää antaa nimi ja sukunimi';
    } else if (
      inputs.updateName &&
      inputs.updateLastname &&
      (!isNaN(inputs.updateName) || !isNaN(inputs.updateLastname))
    ) {
      errors.updateName = 'Nimessä ei voi olla numeroita';
    }

    if (inputs.updatePhone && !/^\+?[1-9]\d{6,14}$/.test(inputs.updatePhone)) {
      errors.updatePhone = 'Anna oikea puhelinnumero';
    }

    if (
      inputs.updateAddress &&
      !/^[\p{L}0-9\s.,-]{3,100}$/u.test(inputs.updateAddress)
    ) {
      errors.updateAddress = 'Anna oikea osoite';
    }

    return errors;
  };

  return {validateLogin, validateRegister, validateUpdateUser};
};

export {useValidate};
