import  React from "react";
import ProdcutContext from "./ProductContext.js";
import url from "../../config.js";
import { useState } from "react";
import { useEffect } from "react";
function ProductContextProvider({children}){

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [priceRange, setPriceRange] = useState([0, 3000]);

  //  Fetch products once here
  useEffect(() => {
    fetch(`${url}/api/products/getproducts`) // select all products from db
      .then((res) => res.json())
      .then((data) => setProducts(data.data))
      .catch((err) => console.error(err));
  }, []);

  //  Cart functions
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) return;
    setCart(cart.map(item =>
      item.id === id ? { ...item, qty } : item
    ));
  };


    return(
        <ProdcutContext.Provider value={{
            products,
            cart ,addToCart , removeFromCart , updateQty ,
            search, setSearch,
            category, setCategory,
            priceRange, setPriceRange,
        }}>
            {children}
        </ProdcutContext.Provider>
    )
}

export default ProductContextProvider;