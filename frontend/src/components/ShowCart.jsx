import axios from "axios";
import React, { useEffect, useState } from "react";
import { cartUrl } from "../repo/api_path";
import useAuthStore from "../store/useAuthStore";
import Checkout from "./Checkout";

const ShowCart = () => {
  const [cartDetail, setCartDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  const { setCartCount } = useAuthStore();

  const cartHandler = async () => {
    const userToken = localStorage.getItem("userToken");

    try {
      const res = await axios.get(`${cartUrl}/details`, {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      });

      setCartDetail(res.data.cart);
      setCartCount(res.data.cart.items.length || 0);
      setLoading(false);
    } catch (error) {
      console.error(error.response?.data || error.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    cartHandler();
  }, []);

  const deleteHandler = async (productId) => {
    const userToken = localStorage.getItem("userToken");

    try {
      await axios.delete(`${cartUrl}/delete/${productId}`, {
        headers: {
          Authorization: `Bearer ${userToken}`,
        },
      });

      alert("Product deleted");
      cartHandler();
    } catch (error) {
      alert(error.message);
    }
  };

  if (loading) return <h3>Loading cart...</h3>;

  if (!cartDetail || cartDetail.items.length === 0) {
    return <div className="cartEmpty">Your cart is empty</div>;
  }

  return (
    <div className="cartContainer">
      <div className="cartTitle">🛒 My Cart</div>

      {cartDetail.items.map((item) => {
        if (!item.product) return null;

        return (
          <div className="cartItem" key={item._id}>
            <img
              src={item.product.image}
              alt={item.product.name}
            />

            <div className="subCart">
              <h4>{item.product.name}</h4>

              <p>
                <strong>Price:</strong> ₹
                {Number(item.product.price) || 0}
              </p>

              <p>
                <strong>Quantity:</strong> {item.quantity}
              </p>

              <p>
                <strong>Total:</strong> ₹
                {(Number(item.product.price) || 0) *
                  item.quantity}
              </p>
            </div>

            <button
              className="cartDelete"
              onClick={() =>
                deleteHandler(item.product._id)
              }
            >
              Delete
            </button>
          </div>
        );
      })}

      <Checkout />
    </div>
  );
};

export default ShowCart;