import {useState} from 'react';
import {useMenu} from '../../hooks/apiHooks';

/**
 * Component for adding new announcements.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {Function} props.postAnnouncement - Function for creating a new announcement.
 * @returns Announcement form.
 */

const AddDiscount = ({postDiscount}) => {
  const {menuArray} = useMenu();

  const [inputs, setInputs] = useState({
    title: '',
    start_date: '',
    end_date: '',
    is_active: '',
    food_id: '',
    discounted_price: '',
  });

  const handleInputChange = (evt) => {
    setInputs({
      ...inputs,
      [evt.target.name]: evt.target.value,
    });
  };

  const handleSubmit = async (evt) => {
    evt.preventDefault();

    try {
      await postDiscount(inputs);

      setInputs({
        title: '',
        start_date: '',
        end_date: '',
        is_active: '',
        food_id: '',
        discounted_price: '',
      });

      alert('Alennus lisätty');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <form className="mt-7" onSubmit={handleSubmit}>
        <label className="font-bold text-xl" htmlFor="food_id">
          Valitse ruoka
        </label>

        <select
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-2 mb-7"
          id="food_id"
          name="food_id"
          value={inputs.food_id}
          onChange={handleInputChange}
          required
        >
          <option value="">Valitse ruoka</option>

          {menuArray.map((food) => (
            <option key={food.food_id} value={food.food_id}>
              {food.name_fi}
            </option>
          ))}
        </select>
        <label className="font-bold  text-xl" htmlFor="discounted_price">
          Alennettu hinta
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-2 mb-7 "
          name="discounted_price"
          type="number"
          id="discounted_price"
          required
          value={inputs.discounted_price}
          onChange={handleInputChange}
        />
        <label className="font-bold  text-xl" htmlFor="title">
          Otsikko
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-2 mb-7 "
          name="title"
          type="text"
          id="title"
          required
          value={inputs.title}
          onChange={handleInputChange}
        />

        <label className=" font-bold  text-xl" htmlFor="start_date">
          Aloitus päivämäärä
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-2 mb-7 "
          name="start_date"
          id="start_date"
          type="datetime-local"
          required
          value={inputs.start_date}
          onChange={handleInputChange}
        />
        <label className=" font-bold  text-xl" htmlFor="end_date">
          Lopetus päivämäärä
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-2 mb-7 "
          name="end_date"
          id="end_date"
          required
          type="datetime-local"
          value={inputs.end_date}
          onChange={handleInputChange}
        />

        <label className="font-bold  text-xl" htmlFor="is_active">
          Valitse voimassaolo
        </label>
        <div className=" text-xl mb-5">
          <label className="mr-5">
            {' '}
            <input
              type="radio"
              value="1"
              name="is_active"
              onChange={handleInputChange}
              required
            />{' '}
            Aktiivinen{' '}
          </label>
          <label className="mr-5">
            {' '}
            <input
              type="radio"
              value="0"
              name="is_active"
              onChange={handleInputChange}
              required
            />{' '}
            Ei aktiivinen{' '}
          </label>
        </div>

        <button
          className="bg-[#f4901a] pr-10 pl-10 pb-3 pt-3 text-xl rounded-4xl font-bold text-[#ffffff] mx-auto block mt-10"
          type="submit"
        >
          Julkaise
        </button>
      </form>
    </div>
  );
};

export default AddDiscount;
