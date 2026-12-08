import {useDiscount} from '../../hooks/apiHooks';
import DiscountCard from './DiscountCard';

/**
 * Displays all discounts for the current restaurant.
 *
 * @returns Discount list view.
 */

const Discount = () => {
  const {discountArray, deleteDiscount} = useDiscount();

  return (
    <div>
      {discountArray.length === 0 ? (
        <p className="text-white text-xl text-center mt-10">
          Kampanjoita ei ole saatavilla.
        </p>
      ) : (
        discountArray.map((item) => (
          <DiscountCard
            key={item.discount_id}
            item={item}
            onDelete={deleteDiscount}
          />
        ))
      )}
    </div>
  );
};

export default Discount;
