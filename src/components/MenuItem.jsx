const MenuItem = ({ name, description, price, image }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
      <img 
        src={image} 
        alt={name}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-amber-900">{name}</h3>
          <span className="text-amber-600 font-bold">{price}</span>
        </div>
        <p className="text-amber-700">{description}</p>
      </div>
    </div>
  );
};

export default MenuItem;