import {useRestaurant} from '../hooks/apiHooks';
import ContactInfoCard from '../components/ContactInfoCard';

const ContactInformation = () => {
  const {restaurantArray} = useRestaurant();

  return (
    <div id="contactInformation">
      <h2>Yhteystiedot</h2>

      <div id="contactInfoContainer">
        {restaurantArray.map((item) => (
          <ContactInfoCard key={item.restaurant_id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default ContactInformation;
