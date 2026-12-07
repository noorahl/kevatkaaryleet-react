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
      <div>
        {discountArray.map((item) => (
          <DiscountCard
            key={item.discount_id}
            item={item}
            onDelete={deleteDiscount}
          />
        ))}
      </div>
    </div>
  );
};

export default Discount;
