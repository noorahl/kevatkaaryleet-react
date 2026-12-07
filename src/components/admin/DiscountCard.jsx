import {Trash2} from 'lucide-react';

/**
 * Displays a single discount card with discount details
 * and a delete action.
 *
 * @component
 * @param {Object} props Component props.
 * @param {Object} props.item Discount data.
 * @param {number} props.item.discount_id Discount ID.
 * @param {string} props.item.title Discount title.
 * @param {string} props.item.start_date Discount start date.
 * @param {string} props.item.end_date Discount end date.
 * @param {boolean} props.item.is_active Discount status.
 * @param {Function} props.onDelete Callback for deleting a discount.
 * @returns Discount card.
 */

const DiscountCard = ({item, onDelete}) => {
  return (
    <div className=" bg-[#e7e6de] relative w-full p-2 rounded-4xl  mt-4 mb-7">
      <div className="pr-8 pt-4 pb-4 pl-4">
        <h3 className="text-xl pb-2 font-bold">{item.title}</h3>
        <p>
          Aloituspäivä: {new Date(item.start_date).toLocaleDateString('fi-FI')}
        </p>

        <p>
          Lopetuspäivä: {new Date(item.end_date).toLocaleDateString('fi-FI')}
        </p>

        <p>Tila: {item.is_active ? 'Aktiivinen' : 'Ei aktiivinen'}</p>
        <Trash2
          className="absolute top-7 right-5 w-6 h-6 cursor-pointer hover:text-[#9c9284]"
          onClick={() => onDelete(item.discount_id)}
        />
      </div>
    </div>
  );
};

export default DiscountCard;
