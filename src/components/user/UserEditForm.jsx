import {useForm} from '../../hooks/formHooks';
import {useUserContext} from '../../hooks/contextHooks';
import {useValidate} from '../../hooks/validation';
import {useState} from 'react';

const editSteps = [
  {
    title: 'Tilitiedot',
    fields: ['updateUsername', 'updateEmail', 'updatePassword'],
  },
  {
    title: 'Yhteystiedot',
    fields: ['updateName', 'updatePhone'],
  },
  {
    title: 'Osoite',
    fields: ['updateAddress', 'updatePostalCode', 'updateCity'],
  },
];

/**
 * Displays a form for editing the logged-in user's information.
 * Validates the input and submits the updated user data.
 *
 * @returns {JSX.Element} The user edit form component.
 */
const UserEditForm = () => {
  const [errors, setErrors] = useState({});
  const [message, updateMessage] = useState();
  const [currentStep, setCurrentStep] = useState(0);

  const initValues = {
    updateUsername: '',
    updateEmail: '',
    updatePassword: '',
    updateName: '',
    updateLastname: '',
    updateAddress: '',
    updatePostalCode: '',
    updateCity: '',
    updatePhone: '',
  };

  const {validateUpdateUser} = useValidate();

  const {handleUpdateUser} = useUserContext();

  /**
   * Validates the updated user data and submits the changes.
   * Removes empty fields before sending the update request.
   * Updates the message state with the server response.
   *
   * @param {Object} formData - The form data containing the updated user information.
   */
  const doPut = async (formData) => {
    try {
      const errorResponse = validateUpdateUser(formData);

      if (Object.keys(errorResponse).length > 0) {
        setErrors(errorResponse);
        const invalidStep = editSteps.findIndex((step) =>
          step.fields.some((field) => errorResponse[field]),
        );
        if (invalidStep !== -1) {
          setCurrentStep(invalidStep);
        }
        return;
      }

      setErrors({});

      const data = {
        username: formData.updateUsername,
        email: formData.updateEmail,
        password: formData.updatePassword,
        address: formData.updateAddress,
        lastname: formData.updateLastname,
        name: formData.updateName,
        postal_code: formData.updatePostalCode,
        city: formData.updateCity,
        phone_number: formData.updatePhone,
      };

      for (const key in data) {
        if (data[key] === '' || data[key] === null || data[key] === undefined) {
          delete data[key];
        }
      }

      const response = await handleUpdateUser(data);

      updateMessage(response.message);
    } catch (error) {
      console.log(error);
    }
  };

  const {handleInputChange, handleSubmit, inputs} = useForm(doPut, initValues);

  const handleEditInputChange = (event) => {
    const {name} = event.target;
    handleInputChange(event);
    setErrors((currentErrors) => {
      const nextErrors = {...currentErrors};
      delete nextErrors[name];

      if (name === 'updateName' || name === 'updateLastname') {
        delete nextErrors.updateName;
      }

      return nextErrors;
    });
  };

  const inputClassName = 'bg-[#9c9284] rounded-2xl p-2.5';
  const labelClassName = 'font-bold';

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-4xl bg-[#e7e6de] p-5"
    >
      <h1 className="text-center text-2xl font-bold">Muokkaa tietoja</h1>

      <p className="text-center text-sm">
        Jätä kentät tyhjiksi, jos et halua muuttaa kyseisiä tietoja.
      </p>

      {message && (
        <p role="status" className="text-center">
          {message}
        </p>
      )}

      <nav aria-label="Tietojen muokkausvaiheet">
        <ol className="grid grid-cols-3 gap-2">
          {editSteps.map((step, index) => (
            <li key={step.title}>
              <button
                type="button"
                onClick={() => setCurrentStep(index)}
                aria-current={currentStep === index ? 'step' : undefined}
                className={`w-full rounded-xl px-2 py-2 text-sm font-semibold transition-colors ${
                  currentStep === index
                    ? 'bg-[#f4901a] text-white'
                    : 'bg-white text-[#514a40] hover:bg-[#f5d7b4]'
                }`}
              >
                <span className="mr-1">{index + 1}.</span>
                {step.title}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <p aria-live="polite" className="text-center text-sm font-semibold">
        Vaihe {currentStep + 1} / {editSteps.length}:{' '}
        {editSteps[currentStep].title}
      </p>

      {currentStep === 0 && (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-lg font-bold">Tilitiedot</legend>

          <label htmlFor="updateUsername" className={labelClassName}>
            Käyttäjänimi
          </label>
          <input
            type="text"
            name="updateUsername"
            id="updateUsername"
            value={inputs.updateUsername}
            onChange={handleEditInputChange}
            className={inputClassName}
          />
          {errors.updateUsername && (
            <p role="alert" className="text-red-600">
              {errors.updateUsername}
            </p>
          )}

          <label htmlFor="updateEmail" className={labelClassName}>
            Sähköposti
          </label>
          <input
            type="email"
            name="updateEmail"
            id="updateEmail"
            value={inputs.updateEmail}
            onChange={handleEditInputChange}
            className={inputClassName}
          />
          {errors.updateEmail && (
            <p role="alert" className="text-red-600">
              {errors.updateEmail}
            </p>
          )}

          <label htmlFor="updatePassword" className={labelClassName}>
            Salasana
          </label>
          <input
            type="password"
            name="updatePassword"
            id="updatePassword"
            value={inputs.updatePassword}
            onChange={handleEditInputChange}
            className={inputClassName}
          />
          {errors.updatePassword && (
            <p role="alert" className="text-red-600">
              {errors.updatePassword}
            </p>
          )}
        </fieldset>
      )}

      {currentStep === 1 && (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-lg font-bold">Yhteystiedot</legend>

          <label htmlFor="updateName" className={labelClassName}>
            Etunimi
          </label>
          <input
            type="text"
            name="updateName"
            id="updateName"
            value={inputs.updateName}
            onChange={handleEditInputChange}
            className={inputClassName}
          />

          <label htmlFor="updateLastname" className={labelClassName}>
            Sukunimi
          </label>
          <input
            type="text"
            name="updateLastname"
            id="updateLastname"
            value={inputs.updateLastname}
            onChange={handleEditInputChange}
            className={inputClassName}
          />
          {errors.updateName && (
            <p role="alert" className="text-red-600">
              {errors.updateName}
            </p>
          )}

          <label htmlFor="updatePhone" className={labelClassName}>
            Puhelinnumero
          </label>
          <input
            type="tel"
            name="updatePhone"
            id="updatePhone"
            value={inputs.updatePhone}
            onChange={handleEditInputChange}
            className={inputClassName}
          />
          {errors.updatePhone && (
            <p role="alert" className="text-red-600">
              {errors.updatePhone}
            </p>
          )}
        </fieldset>
      )}

      {currentStep === 2 && (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-lg font-bold">Osoitetiedot</legend>

          <label htmlFor="updateAddress" className={labelClassName}>
            Katuosoite
          </label>
          <input
            type="text"
            name="updateAddress"
            id="updateAddress"
            value={inputs.updateAddress}
            onChange={handleEditInputChange}
            className={inputClassName}
          />
          {errors.updateAddress && (
            <p role="alert" className="text-red-600">
              {errors.updateAddress}
            </p>
          )}

          <label htmlFor="updatePostalCode" className={labelClassName}>
            Postinumero
          </label>
          <input
            type="text"
            name="updatePostalCode"
            id="updatePostalCode"
            autoComplete="postal-code"
            value={inputs.updatePostalCode}
            onChange={handleEditInputChange}
            className={inputClassName}
          />

          <label htmlFor="updateCity" className={labelClassName}>
            Kaupunki
          </label>
          <input
            type="text"
            name="updateCity"
            id="updateCity"
            autoComplete="address-level2"
            value={inputs.updateCity}
            onChange={handleEditInputChange}
            className={inputClassName}
          />
        </fieldset>
      )}

      <div className="mt-2 flex justify-between gap-3">
        {currentStep > 0 ? (
          <button
            type="button"
            onClick={() => setCurrentStep((step) => step - 1)}
            className="rounded-4xl bg-[#9c9284] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#82796c]"
          >
            ← Edellinen
          </button>
        ) : (
          <span />
        )}

        {currentStep < editSteps.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentStep((step) => step + 1)}
            className="ml-auto rounded-4xl bg-[#f4901a] px-4 py-2 font-bold text-white transition-colors hover:bg-[#d9790d]"
          >
            Seuraava →
          </button>
        ) : (
          <button
            type="submit"
            className="ml-auto rounded-4xl bg-[#f4901a] px-4 py-2 font-bold text-white transition-colors hover:bg-[#d9790d]"
          >
            Muuta tietoja
          </button>
        )}
      </div>
    </form>
  );
};

export default UserEditForm;
