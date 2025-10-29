import { atom } from 'jotai';

export const cartItemsAtom = atom([]);

export const addToCartAtom = atom(
  null,
  (get, set, newItem) => {
    const currentItems = get(cartItemsAtom);
    const existingItem = currentItems.find(item => item.id === newItem.id);
    
    if (existingItem) {
      set(cartItemsAtom, currentItems.map(item =>
        item.id === newItem.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      set(cartItemsAtom, [...currentItems, { ...newItem, quantity: 1 }]);
    }
  }
);

export const updateQuantityAtom = atom(
  null,
  (get, set, { id, quantity }) => {
    const currentItems = get(cartItemsAtom);
    if (quantity <= 0) {
      set(cartItemsAtom, currentItems.filter(item => item.id !== id));
    } else {
      set(cartItemsAtom, currentItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      ));
    }
  }
);

export const removeFromCartAtom = atom(
  null,
  (get, set, id) => {
    const currentItems = get(cartItemsAtom);
    set(cartItemsAtom, currentItems.filter(item => item.id !== id));
  }
);

export const cartTotalAtom = atom(
  (get) => {
    const items = get(cartItemsAtom);
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }
);

export const cartCountAtom = atom(
  (get) => {
    const items = get(cartItemsAtom);
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }
);