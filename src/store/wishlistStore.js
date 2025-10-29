import { atom } from 'jotai';

export const wishlistAtom = atom([]);

export const addToWishlistAtom = atom(
  null,
  (get, set, book) => {
    const currentWishlist = get(wishlistAtom);
    const exists = currentWishlist.find(item => item.id === book.id);
    
    if (!exists) {
      set(wishlistAtom, [...currentWishlist, book]);
    }
  }
);

export const removeFromWishlistAtom = atom(
  null,
  (get, set, bookId) => {
    const currentWishlist = get(wishlistAtom);
    set(wishlistAtom, currentWishlist.filter(item => item.id !== bookId));
  }
);

export const isInWishlistAtom = atom(
  (get) => (bookId) => {
    const wishlist = get(wishlistAtom);
    return wishlist.some(item => item.id === bookId);
  }
);