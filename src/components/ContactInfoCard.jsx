const ContactInfoCard = ({item}) => {
  return (
    <div id="contactInfoCard">
      <h3>{item.name}</h3>
      <p>Osoite: {item.address}</p>
      <p>Puhelinnumero: {item.phone_number}</p>
      <p>Sähköposti: {item.email}</p>
      <p>Aukiolo: {item.opening_hours}</p>
    </div>
  );
};

export default ContactInfoCard;
