import { useContext } from 'react';
import React from 'react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import ProductsContext from '../context/ProductsContext';
import CartContext from '../context/CartContext';

const Product = () => {
  const params = useParams();

  const { products } = useContext(ProductsContext);
  const { cart, setCart } = useContext(CartContext);
   const [addedToCart, setAddedToCart] = useState(false);

  let product = products.find(prod => prod.id === Number(params.id));

  if (!product) {
    return <div>Loading...</div>;
  }

  const quantityOptions = Array.from({ length: 6 }, (_, index) => (
    <option key={index + 1} value={index + 1}>
      {index + 1}
    </option>
  ));

  const addToCart = (event) => {
    event.preventDefault();

    const existingProduct = cart.find(item => item.id === params.id);

    if (existingProduct) {
      existingProduct.qty += Number(event.target.selectQty.value);

      setCart([...cart]);

    } else {
      setCart([...cart, {
        id: params.id,
        title: product.title,
        price: product.price,
        image: product.image,
        qty: Number(event.target.selectQty.value),
      }]);
    }
  };

  return (
    <section className="single container">

      <article className="row">
        <div className="col-md-4">
          <div className="product-image">
            <img src={product.image} alt={product.title} className="img-fluid" />
          </div>
        </div>
        <div className="col-md-8">
          <div className="product-info">
            <h3 className="product-name">{product.title}</h3>
            <div className="product-price">${product.price}</div>
            <p className="product-description">{product.description}</p>
            <form className="add-to-cart-form" onSubmit={(e) => {
              addToCart(e);
              setAddedToCart(true);
            }}>
              <label htmlFor="selectQty">Quantity: <select name="selectQty" id="selectQty">
                {quantityOptions}
              </select> </label>

              <button type="submit" className="btn btn-primary mt-3">Add to Cart</button>
              {
                addedToCart && <p className="text-success mt-2">Product added to cart!</p>
              }
            </form>
            <hr />
            <p className="product-category">Category: {product.category}</p>
            <hr />
            <p>Share:</p>
            <div className="social-icons">
              <button className="btn btn-primary"><i className="fab fa-facebook-square"></i></button>
              <button className="btn btn-primary"><i className="fab fa-instagram"></i></button>
              <button className="btn btn-primary"><i className="fab fa-twitter"></i></button>
              <button className="btn btn-primary"><i className="fab fa-pinterest"></i></button>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};

export default Product;
