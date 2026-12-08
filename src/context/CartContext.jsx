import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS, BUSINESS_INFO } from '../data/products';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  // Cart items stored in state with localStorage
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('ayus_aqwa_bottle_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // UI state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderSuccessData, setOrderSuccessData] = useState(null);

  // Toast notifications
  const [toasts, setToasts] = useState([]);

  // Save cart to local storage
  useEffect(() => {
    try {
      localStorage.setItem('ayus_aqwa_bottle_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  const addToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Add to cart - allows even 1 single bottle
  const addToCart = (product, quantity = 1) => {
    const qty = Math.max(1, Number(quantity) || 1);
    const itemKey = `${product.id}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.itemKey === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.itemKey === itemKey
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      } else {
        return [
          ...prev,
          {
            itemKey,
            id: product.id,
            name: product.name,
            price: product.price,
            size: product.size,
            image: product.primaryImage,
            quantity: qty
          }
        ];
      }
    });

    addToast(`Added ${qty}x "${product.name} (₹${product.price})" to cart!`);
    setIsCartOpen(true);
  };

  // Buy Now: adds to cart and directly opens checkout modal
  const buyNow = (product, quantity = 1) => {
    const qty = Math.max(1, Number(quantity) || 1);
    const itemKey = `${product.id}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.itemKey === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.itemKey === itemKey
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      } else {
        return [
          ...prev,
          {
            itemKey,
            id: product.id,
            name: product.name,
            price: product.price,
            size: product.size,
            image: product.primaryImage,
            quantity: qty
          }
        ];
      }
    });

    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const updateQuantity = (itemKey, delta) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.itemKey === itemKey) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (itemKey) => {
    setCart((prev) => prev.filter((item) => item.itemKey !== itemKey));
    addToast('Item removed from cart', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  // Cart calculations - strictly calculates total price based on quantities
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = 0;
  const freeShippingThreshold = 0;
  const amountToFreeShipping = 0;
  const freeShippingProgress = 100;
  const totalSavings = 0;

  // WhatsApp order message generator
  const getWhatsAppOrderLink = (customerInfo = {}) => {
    const { name, phone, address, pincode } = customerInfo;
    
    if (cart.length === 0) {
      return `https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=${encodeURIComponent(
        'Hello AYUS AQWA BOTTLE! I would like to order packaged drinking water bottles.'
      )}`;
    }
    
    let text = `*New Order - AYUS AQWA BOTTLE*\n`;
    text += `Pure Water. Pure Life.\n\n`;
    
    if (name) {
      text += `*Customer Details:*\n`;
      text += `• Name: ${name}\n`;
      text += `• Mobile: ${phone || 'Not provided'}\n`;
      text += `• Address: ${address || 'Not provided'}\n`;
      if (pincode) text += `• Pincode: ${pincode}\n`;
      text += `\n`;
    }

    text += `*Order Items:*\n`;
    cart.forEach((item, index) => {
      text += `${index + 1}. ${item.name} (₹${item.price}) x ${item.quantity} = ₹${(item.price * item.quantity).toLocaleString('en-IN')}\n`;
    });
    
    text += `\n*Total Order Amount:* ₹${subtotal.toLocaleString('en-IN')}\n`;
    text += `*Payment:* Cash on Delivery / UPI\n\n`;
    text += `Please confirm my order. Thank you!`;

    return `https://wa.me/${BUSINESS_INFO.whatsappPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        buyNow,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        shippingFee,
        freeShippingThreshold,
        amountToFreeShipping,
        freeShippingProgress,
        totalSavings,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        selectedProduct,
        setSelectedProduct,
        orderSuccessData,
        setOrderSuccessData,
        toasts,
        addToast,
        removeToast,
        getWhatsAppOrderLink,
        allProducts: PRODUCTS,
        businessInfo: BUSINESS_INFO
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
