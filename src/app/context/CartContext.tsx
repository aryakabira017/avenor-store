
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
};

export type WishlistItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  slug: string;
};

type CartContextType = {
  cart: CartItem[];
  wishlist: WishlistItem[];
  addToCart: (item: CartItem) => void;
  clearCart: () => void;
  removeFromCart: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, quantity: number) => void;
  addToWishlist: (item: WishlistItem) => void;
  removeFromWishlist: (id: string) => void;
  isInWishlist: (id: string) => boolean;
  cartCount: number;
  cartTotal: number;
  wishlistCount: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("avenor-cart");
    const savedWishlist = localStorage.getItem("avenor-wishlist");

    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch {
        localStorage.removeItem("avenor-cart");
      }
    }

    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch {
        localStorage.removeItem("avenor-wishlist");
      }
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("avenor-cart", JSON.stringify(cart));
      localStorage.setItem("avenor-wishlist", JSON.stringify(wishlist));
    }
  }, [cart, wishlist, isLoaded]);

  function addToCart(item: CartItem) {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (product) => product.id === item.id && product.size === item.size
      );

      if (existingItem) {
        return currentCart.map((product) =>
          product.id === item.id && product.size === item.size
            ? { ...product, quantity: product.quantity + item.quantity }
            : product
        );
      }

      return [...currentCart, item];
    });
  }

  function removeFromCart(id: string, size: string) {
    setCart((currentCart) =>
      currentCart.filter(
        (item) => !(item.id === id && item.size === size)
      )
    );
  }

  function clearCart() {
    setCart([]);
  }

  function updateQuantity(id: string, size: string, quantity: number) {
    if (quantity < 1) return;

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === id && item.size === size
          ? { ...item, quantity }
          : item
      )
    );
  }

  function addToWishlist(item: WishlistItem) {
    setWishlist((currentWishlist) => {
      const alreadyExists = currentWishlist.some(
        (product) => product.id === item.id
      );

      if (alreadyExists) return currentWishlist;

      return [...currentWishlist, item];
    });
  }

  function removeFromWishlist(id: string) {
    setWishlist((currentWishlist) =>
      currentWishlist.filter((item) => item.id !== id)
    );
  }

  function isInWishlist(id: string) {
    return wishlist.some((item) => item.id === id);
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const wishlistCount = wishlist.length;

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        clearCart,
        removeFromCart,
        updateQuantity,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        cartCount,
        cartTotal,
        wishlistCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
}

