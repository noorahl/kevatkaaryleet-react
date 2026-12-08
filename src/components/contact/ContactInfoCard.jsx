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
    <div className="h-full bg-[#9c9284] text-[#ffffff] rounded-4xl p-5 font-bold">
      <h3 className="text-xl pb-2">{item.name}</h3>
      <p className="p-0.3">Osoite: {item.address}</p>
      <p className="p-0.3 ">Puhelinnumero: {item.phone_number}</p>
      <p className="p-0.3">Sähköposti: {item.email}</p>
      <p className="p-0.3">Aukiolo: {item.opening_hours}</p>
    </div>
  );
};

export default ContactInfoCard;
