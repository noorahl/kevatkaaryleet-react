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
