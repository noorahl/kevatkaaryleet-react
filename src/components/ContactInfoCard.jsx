/**
 * Displays contact information for a single restaurant.
 *
 * @param {Object} props Component props.
 * @param {Object} props.item Restaurant data.
 * @param {string} props.item.name Restaurant name.
 * @param {string} props.item.address Restaurant address.
 * @param {string} props.item.phone_number Restaurant phone number.
 * @param {string} props.item.email Restaurant email address.
 * @param {string} props.item.opening_hours Restaurant opening hours.
 * @returns Restaurant contact information card.
 */

const ContactInfoCard = ({item}) => {
  return (
    <div className="bg-[#9c9284] text-[#ffffff] rounded-4xl p-5">
      <h3 className="font-bold text-xl pb-2">{item.name}</h3>
      <p>Osoite: {item.address}</p>
      <p>Puhelinnumero: {item.phone_number}</p>
      <p>Sähköposti: {item.email}</p>
      <p>Aukiolo: {item.opening_hours}</p>
    </div>
  );
};

export default ContactInfoCard;
