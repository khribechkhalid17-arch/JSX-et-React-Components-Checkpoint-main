import product from "./Product.js";

const Price=()=> {
  return <span className="badge bg-success fs-5">{product.price} €</span>;
};

export default Price;
