import {SquarePen, Trash2} from 'lucide-react';

/**
 * Displays a single menu item card with update and delete buttons.
 *
 * @component
 * @param {Object} props.item - Menu item data.
 * @param {Function} props.onDelete - Callback for deleting a menu item.
 * @param {Function} props.onUpdate - Callback for opening the update form.
 * @returns Menu item card.
 */

const MenuCard = ({item, onDelete, onUpdate}) => {
  console.log(item.title);

  return (
    <div className=" bg-[#e7e6de] relative w-full p-2 rounded-4xl  mt-4 mb-7">
      <div className="pr-8 pt-4 pb-4 pl-4">
        <h3 className="text-xl pb-2 font-bold">{item.name_fi}</h3>
        <p>{item.description_fi}</p>
        <SquarePen
          className="absolute top-5 right-5 w-6 h-6 cursor-pointer hover:text-[#9c9284]"
          onClick={() => onUpdate(item)}
        />
        <Trash2
          className="absolute top-14 right-5 w-6 h-6 cursor-pointer hover:text-[#9c9284]"
          onClick={() => onDelete(item.food_id)}
        />
      </div>
    </div>
  );
};

export default MenuCard;
