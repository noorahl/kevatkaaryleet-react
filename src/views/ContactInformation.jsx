import {useRestaurant} from '../hooks/apiHooks';
import ContactInfoCard from '../components/contact/ContactInfoCard';

/**
 * Displays contact information for all restaurants.
 *
 * @returns Contact information page.
 */

const ContactInformation = () => {
  const {restaurantArray} = useRestaurant();

  const loading = restaurantArray.length === 0;

  return (
    <div className="m-10 p-7 bg-[#e7e6de] rounded-4xl max-w-[90%] mx-auto">
      <h2 className="font-bold text-2xl mb-5">Yhteystiedot</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 pb-3 pt-3">
        {loading
          ? Array.from({length: 5}).map((_, index) => (
              <div
                key={index}
                className="min-h-[200px] rounded-xl bg-gray-200 animate-pulse"
              />
            ))
          : restaurantArray.map((item) => (
              <ContactInfoCard key={item.restaurant_id} item={item} />
            ))}

        <img
          src="/kevatkaaryle-logo-card.svg"
          alt="Kevätkääryle"
          width="501"
          height="330"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="block h-auto w-full"
        />
      </div>
    </div>
  );
};

export default ContactInformation;
