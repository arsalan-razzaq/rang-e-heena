import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  addCartItemApi,
  getCartApi,
  removeCartItemApi,
  updateCartItemApi,
} from "../api/customerApi";
import { useAuth } from "./AuthContext";

const CartContext = createContext(null);

function emptyCart() {
  return {
    id: null,
    items: [],
    summary: {
      subtotal: 0,
      discount_total: 0,
      total: 0,
    },
  };
}

export function CartProvider({ children }) {
  const { token, isAuthenticated, isCustomer, bootstrapped } = useAuth();
  const [cart, setCart] = useState(emptyCart());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function syncCart() {
      if (!bootstrapped) {
        return;
      }

      if (!isAuthenticated || !isCustomer) {
        setCart(emptyCart());
        return;
      }

      setLoading(true);
      setError("");

      try {
        const currentCart = await getCartApi(token);
        if (!ignore && currentCart) {
          setCart(currentCart);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message || "Unable to load cart.");
          setCart(emptyCart());
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    syncCart();

    return () => {
      ignore = true;
    };
  }, [bootstrapped, isAuthenticated, isCustomer, token]);

  function assertCustomerAuth() {
    if (!isAuthenticated || !isCustomer) {
      throw new Error("Customer login required.");
    }
  }

  async function refreshCart() {
    assertCustomerAuth();
    const currentCart = await getCartApi(token);
    setCart(currentCart || emptyCart());
    return currentCart;
  }

  async function addItem(productId, quantity) {
    assertCustomerAuth();
    const nextCart = await addCartItemApi(token, { product_id: productId, quantity });
    setCart(nextCart || emptyCart());
    return nextCart;
  }

  async function updateItem(itemId, quantity) {
    assertCustomerAuth();
    const nextCart = await updateCartItemApi(token, itemId, { quantity });
    setCart(nextCart || emptyCart());
    return nextCart;
  }

  async function removeItem(itemId) {
    assertCustomerAuth();
    const nextCart = await removeCartItemApi(token, itemId);
    setCart(nextCart || emptyCart());
    return nextCart;
  }

  const value = useMemo(() => {
    const items = cart?.items || [];
    const cartCount = items.reduce((sum, item) => sum + Number(item.quantity || 0), 0);

    return {
      cart,
      items,
      summary: cart?.summary || emptyCart().summary,
      cartCount,
      loading,
      error,
      setError,
      refreshCart,
      addItem,
      updateItem,
      removeItem,
    };
  }, [cart, error, loading]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}
