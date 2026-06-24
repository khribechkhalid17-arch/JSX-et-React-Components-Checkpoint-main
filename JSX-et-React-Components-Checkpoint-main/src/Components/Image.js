import product from './Product.js';

const Image = () => {
  return (
    <img 
      src={product.image} 
      alt={product.name}
      className="img-fluid rounded"
      style={{ maxHeight: '200px' }}
    />
  );
};

export default Image;