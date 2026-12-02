import React, { createContext, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { calculatePrice } from '@/utils/pricing';
import { PRODUCTS } from '@/data/products';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [postLoginTarget, setPostLoginTarget] = useState('/checkout');
  const [authMessage, setAuthMessage] = useState('');

  const [filter, setFilter] = useState({
    category: 'All',
    subCategory: '',
    purity: '',
    weightGrams: null,
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [activePolicy, setActivePolicy] = useState('chit-terms');
  const [toast, setToast] = useState('');

  const [wishlist, setWishlist] = useState(['gold-ring-22k-01', 'dia-ring-18k-01']);
  const [cart, setCart] = useState(() => {
    const first = PRODUCTS[0];
    const p = calculatePrice(first);
    return [
      {
        key: `${first.id}-${first.purity}-${first.weightGrams}`,
        product: first,
        selectedPurity: first.purity,
        selectedWeight: first.weightGrams,
        quantity: 1,
        unitPrice: p.finalPrice,
      },
    ];
  });

  const notify = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2800);
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const addToCart = ({ product, selectedPurity, selectedWeight, quantity = 1, unitPrice }) => {
    const pricing = calculatePrice(product, selectedPurity, selectedWeight);
    const finalUnit = unitPrice || pricing.finalPrice;
    const purity = selectedPurity || product.purity;
    const weight = selectedWeight || product.weightGrams;
    const key = `${product.id}-${purity}-${weight}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + quantity } : i));
      }
      return [
        ...prev,
        {
          key,
          product,
          selectedPurity: purity,
          selectedWeight: weight,
          quantity,
          unitPrice: finalUnit,
        },
      ];
    });
    notify(`Added ${product.name} to cart`);
  };

  const updateCartQty = (key, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setCart((prev) => prev.map((i) => (i.key === key ? { ...i, quantity: qty } : i)));
  };

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => setCart([]);

  // Mandatory sign-in check before purchase payment or chit installment payment
  const guardPaymentRoute = (targetPath, message) => {
    if (user) {
      navigate(targetPath);
      return true;
    }
    setPostLoginTarget(targetPath);
    setAuthMessage(
      message || 'Please Sign In or Sign Up before proceeding to payment.'
    );
    navigate('/auth');
    return false;
  };

  const completeAuth = (userProfile) => {
    setUser(userProfile);
    setAuthMessage('');
    notify(`Signed in as ${userProfile.name}`);
    const next = postLoginTarget || '/';
    setPostLoginTarget('/checkout');
    navigate(next);
  };

  const signOut = () => {
    setUser(null);
    notify('You have signed out');
  };

  const openPolicy = (policyId) => {
    setActivePolicy(policyId);
    navigate('/policy');
  };

  return (
    <StoreContext.Provider
      value={{
        user,
        authMessage,
        completeAuth,
        signOut,
        guardPaymentRoute,
        filter,
        setFilter,
        searchQuery,
        setSearchQuery,
        cart,
        cartCount: cart.reduce((sum, i) => sum + i.quantity, 0),
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        activePolicy,
        setActivePolicy,
        openPolicy,
        toast,
        notify,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
