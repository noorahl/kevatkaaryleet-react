import {useEffect, useState} from 'react';
import {useMenu} from '../../hooks/apiHooks';

/**
 * Component for updating an existing menu item.
 *
 * @component
 * @param {Object} props.food - The food item being edited.
 * @param {Function} props.onClose - Callback for returning to the menu view.
 * @returns Food update form.
 */

const UpdateFood = ({food, onClose}) => {
  const {putMenu} = useMenu();
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (food) {
      const restrictionMap = {
        L: 1,
        G: 2,
        V: 3,
      };

      setInputs({
        name_fi: food.name_fi || '',
        name_eng: food.name_eng || '',
        description_fi: food.description_fi || '',
        description_eng: food.description_eng || '',
        price: food.price || '',
        is_available: String(food.is_available),
        category_id: String(food.category_id),
        restrictions: (food.restrictions || [])
          .map((restriction) => restrictionMap[restriction])
          .filter((id) => id !== undefined),
      });
    }
  }, [food]);

  const [inputs, setInputs] = useState({
    name_fi: '',
    name_eng: '',
    description_fi: '',
    description_eng: '',
    price: '',
    is_available: '',
    category_id: '',
    restrictions: [],
  });

  const handleInputChange = (evt) => {
    setInputs({
      ...inputs,
      [evt.target.name]: evt.target.value,
    });
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();
    console.log(inputs);

    try {
      const formData = new FormData();

      formData.append('name_fi', inputs.name_fi);
      formData.append('name_eng', inputs.name_eng);
      formData.append('description_fi', inputs.description_fi);
      formData.append('description_eng', inputs.description_eng);
      formData.append('price', inputs.price);
      formData.append('is_available', inputs.is_available);
      formData.append('category_id', inputs.category_id);

      inputs.restrictions.forEach((restriction) => {
        formData.append('restrictions', restriction);
      });

      formData.append('image_url', food.image_url);

      if (file) {
        formData.append('image', file);
      }

      await putMenu(food.food_id, formData);

      setInputs({
        name_fi: '',
        name_eng: '',
        description_fi: '',
        description_eng: '',
        price: '',
        is_available: '',
        category_id: '',
        restrictions: [],
      });

      setFile(null);

      alert('Ruoka lisätty');
    } catch (error) {
      console.error(error);
    }
  };

  const handleFileChange = (evt) => {
    if (evt.target.files) {
      console.log(evt.target.files[0]);
      setFile(evt.target.files[0]);
    }
  };

  const handleRestrictionChange = (evt) => {
    const value = Number(evt.target.value);

    if (evt.target.checked) {
      setInputs({
        ...inputs,
        restrictions: [...inputs.restrictions, value],
      });
    } else {
      setInputs({
        ...inputs,
        restrictions: inputs.restrictions.filter((item) => item !== value),
      });
    }
  };

  return (
    <div>
      <form className="mt-7" onSubmit={handleSubmit}>
        <label className="font-bold  text-xl" htmlFor="name_fi">
          Nimi suomeksi
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-1 mb-5 "
          name="name_fi"
          type="text"
          id="name_fi"
          value={inputs.name_fi}
          onChange={handleInputChange}
        />
        <label className="font-bold  text-xl" htmlFor="name_eng">
          Nimi englanniksi
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-1 mb-5 "
          name="name_eng"
          type="text"
          id="name_eng"
          value={inputs.name_eng}
          onChange={handleInputChange}
        />
        <label className="font-bold  text-xl" htmlFor="description_fi">
          Kuvaus suomeksi
        </label>

        <textarea
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 h-40 mt-1 mb-5 "
          name="description_fi"
          type="text"
          id="description_fi"
          value={inputs.description_fi}
          onChange={handleInputChange}
        />

        <label className="font-bold  text-xl" htmlFor="description_eng">
          Kuvaus englanniksi
        </label>

        <textarea
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 h-40 mt-1 mb-5 "
          name="description_eng"
          type="text"
          id="description_eng"
          value={inputs.description_eng}
          onChange={handleInputChange}
        />
        <label className="font-bold  text-xl" htmlFor="price">
          Hinta
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-1 mb-5"
          name="price"
          type="number"
          id="price"
          value={inputs.price}
          onChange={handleInputChange}
        />
        <label className="font-bold  text-xl">Valitse rajoitteet</label>
        <div className=" text-xl mb-5">
          <label className="mr-5">
            {' '}
            <input
              type="checkbox"
              name="Vegan"
              value="3"
              checked={inputs.restrictions.includes(3)}
              onChange={handleRestrictionChange}
            />{' '}
            Vegaani{' '}
          </label>
          <label className="mr-5">
            {' '}
            <input
              type="checkbox"
              name="lactos-free"
              value="1"
              checked={inputs.restrictions.includes(1)}
              onChange={handleRestrictionChange}
            />{' '}
            Laktoositon{' '}
          </label>
          <label>
            {' '}
            <input
              type="checkbox"
              name="gluten-free"
              value="2"
              checked={inputs.restrictions.includes(2)}
              onChange={handleRestrictionChange}
            />{' '}
            Gluteeniton{' '}
          </label>
        </div>

        <label className="font-bold  text-xl" htmlFor="is_available">
          Valitse saatavuus
        </label>
        <div className=" text-xl mb-5">
          <label className="mr-5">
            {' '}
            <input
              type="radio"
              value="1"
              name="is_available"
              onChange={handleInputChange}
            />{' '}
            Saatavilla{' '}
          </label>
          <label className="mr-5">
            {' '}
            <input
              type="radio"
              value="0"
              name="is_available"
              onChange={handleInputChange}
            />{' '}
            Ei saatavilla{' '}
          </label>
        </div>
        <label className="font-bold  text-xl" htmlFor="category">
          Valitse kategoria
        </label>
        <div className=" text-xl mb-5">
          <label className="mr-5">
            {' '}
            <input
              type="radio"
              value="1"
              name="category_id"
              onChange={handleInputChange}
            />{' '}
            Alkupalat{' '}
          </label>
          <label className="mr-5">
            {' '}
            <input
              type="radio"
              value="2"
              name="category_id"
              onChange={handleInputChange}
            />{' '}
            Pääruuat{' '}
          </label>
          <label className="mr-5">
            {' '}
            <input
              type="radio"
              value="3"
              name="category_id"
              onChange={handleInputChange}
            />{' '}
            Jälkiruuat{' '}
          </label>
          <label className="mr-5">
            {' '}
            <input
              type="radio"
              value="4"
              name="category_id"
              onChange={handleInputChange}
            />{' '}
            Juomat{' '}
          </label>
        </div>
        <label className="font-bold  text-xl" htmlFor="file">
          Valitse tuotekuva
        </label>
        <input
          className="w-full p-2 bg-[#e7e6de] border border-gray-400 rounded-4xl mt-1 mb-5
             file:bg-[#9c9284]
             file:px-4
             file:py-2
             file:rounded-4xl
             file:font-bold
             file:cursor-pointer"
          name="file"
          type="file"
          id="file"
          accept="image/*"
          onChange={handleFileChange}
        />
        <img
          className="mx-auto block"
          src={
            file
              ? URL.createObjectURL(file)
              : 'https://placehold.co/200?text=Choose+image'
          }
          alt="preview"
          width="200"
        />
        <div className="flex justify-center mt-10">
          <button
            className="bg-[#f4901a] pr-10 pl-10 pb-3 pt-3 text-xl rounded-4xl font-bold text-[#ffffff] mx-auto block mt-10"
            type="submit"
          >
            Julkaise
          </button>

          <button
            className="bg-[#f4901a] pr-10 pl-10 pb-3 pt-3 text-xl rounded-4xl font-bold text-[#ffffff] mx-auto block mt-10"
            onClick={onClose}
          >
            Takaisin
          </button>
        </div>
      </form>
    </div>
  );
};

export default UpdateFood;
