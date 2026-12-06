import {useState} from 'react';

/**
 * Component for adding new announcements.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {Function} props.postAnnouncement - Function for creating a new announcement.
 * @returns Announcement form.
 */

const AddAnnouncement = ({postAnnouncement}) => {
  const [inputs, setInputs] = useState({
    title: '',
    content: '',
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
      await postAnnouncement(inputs);

      setInputs({
        title: '',
        content: '',
      });

      alert('Tiedote lisätty');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <form className="mt-7" onSubmit={handleSubmit}>
        <label className="font-bold  text-xl" htmlFor="title">
          Otsikko
        </label>

        <input
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 mt-4 mb-7 "
          name="title"
          type="text"
          id="title"
          required
          value={inputs.title}
          onChange={handleInputChange}
        />

        <label className=" font-bold  text-xl" htmlFor="content">
          Sisältö
        </label>

        <textarea
          className="w-full p-2 rounded-4xl bg-[#e7e6de] border border-gray-400 h-40 mt-4 mb-7 "
          name="content"
          id="content"
          required
          value={inputs.content}
          onChange={handleInputChange}
        />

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

export default AddAnnouncement;
