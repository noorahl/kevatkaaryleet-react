import {Trash2} from 'lucide-react';

/**
 * Displays a single announcement with its publication date and content.
 *
 * @component
 * @param {Object} props - Component props.
 * @param {Object} props.item - Announcement data.
 * @param {number} props.item.announcement_id - Announcement ID.
 * @param {string} props.item.content - Announcement content.
 * @param {string} props.item.announcement_date - Announcement date.
 * @param {Function} props.onDelete - Callback for deleting an announcement.
 * @returns Announcement card.
 */

const Announcement = ({item, onDelete}) => {
  console.log(item.title);

  return (
    <div className="relative w-full p-2 mt-4 mb-7 font-bold text-[#ffffff]">
      <h3 className="text-xl pb-2">
        {new Date(item.announcement_date).toLocaleDateString('fi-FI')}
      </h3>
      <p>{item.content}</p>
      <Trash2
        className="absolute top-5 right-5 w-6 h-6 cursor-pointer text-[#ffffff] hover:text-[#e7e6de]"
        onClick={() => onDelete(item.announcement_id)}
      />
    </div>
  );
};

export default Announcement;
