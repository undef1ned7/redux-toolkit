import React, { useEffect, useState } from "react";
import { useShop } from "./store/reducers/shop/shopSlice";
import { createProduct, getProducts } from "./store/reducers/shop/shopThunks";
import { useDispatch } from "react-redux";

const App = () => {
  const { products, loading, error } = useShop();
  const dispatch = useDispatch();
  const [state, setState] = useState({
    title: "",
    price: "",
    description: "",
    category: "",
    image: "",
  });

  const onChange = (event) => {
    const { name, value } = event.target;
    setState((prev) => ({ ...prev, [name]: value }));
  };

  const onFormSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(createProduct(state)).unwrap();
      setState({
        title: "",
        price: "",
        description: "",
        category: "",
        image: "",
      });
    } catch (e) {
      console.log(e);
    }
  };

  console.log(state);

  useEffect(() => {
    dispatch(getProducts());
  }, []);

  return (
    <div>
      <h1>Hello, World!</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.title} - ${product.price}
          </li>
        ))}
      </ul>
      <form onSubmit={onFormSubmit}>
        <input
          type="text"
          value={state.title}
          onChange={onChange}
          name="title"
        />
        <input
          type="text"
          value={state.price}
          onChange={onChange}
          name="price"
        />
        <input
          type="text"
          value={state.description}
          onChange={onChange}
          name="description"
        />
        <input
          type="text"
          value={state.category}
          onChange={onChange}
          name="category"
        />
        <input
          type="text"
          value={state.image}
          onChange={onChange}
          name="image"
        />
        <button>submit</button>
      </form>
    </div>
  );
};

export default App;
