import React, { createContext, useContext, useMemo, useState } from 'react';
import { getInRoomDishById, IN_ROOM_DISHES, InRoomDishItem } from '../data/dining';

export interface CartEntry {
  dish: InRoomDishItem;
  quantity: number;
  unitPrice: number;
}

interface InRoomCartContextValue {
  items: Record<string, CartEntry>;
  totalItems: number;
  subtotal: number;
  firstCartImage: InRoomDishItem['image'] | null;
  getQuantity: (dishId: string) => number;
  incrementDish: (dishId: string, unitPrice?: number) => void;
  decrementDish: (dishId: string) => void;
  clearCart: () => void;
}

const InRoomCartContext = createContext<InRoomCartContextValue | null>(null);

export function InRoomCartProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<Record<string, CartEntry>>({});

  const incrementDish = (dishId: string, unitPrice?: number) => {
    const dish = getInRoomDishById(dishId);
    setItems(prev => {
      const existing = prev[dishId];
      const nextQty = (existing?.quantity ?? 0) + 1;
      return {
        ...prev,
        [dishId]: {
          dish,
          quantity: nextQty,
          unitPrice: unitPrice ?? existing?.unitPrice ?? dish.price,
        },
      };
    });
  };

  const decrementDish = (dishId: string) => {
    setItems(prev => {
      const existing = prev[dishId];
      if (!existing) {
        return prev;
      }
      if (existing.quantity <= 1) {
        const next = { ...prev };
        delete next[dishId];
        return next;
      }
      return {
        ...prev,
        [dishId]: {
          ...existing,
          quantity: existing.quantity - 1,
        },
      };
    });
  };

  const clearCart = () => setItems({});

  const value = useMemo<InRoomCartContextValue>(() => {
    const entries = Object.values(items);
    const totalItems = entries.reduce((sum, entry) => sum + entry.quantity, 0);
    const subtotal = entries.reduce(
      (sum, entry) => sum + entry.unitPrice * entry.quantity,
      0,
    );
    const firstCartImage =
      entries.length > 0 ? entries[0].dish.image : IN_ROOM_DISHES[0].image;

    return {
      items,
      totalItems,
      subtotal,
      firstCartImage: totalItems > 0 ? firstCartImage : null,
      getQuantity: (dishId: string) => items[dishId]?.quantity ?? 0,
      incrementDish,
      decrementDish,
      clearCart,
    };
  }, [items]);

  return (
    <InRoomCartContext.Provider value={value}>
      {children}
    </InRoomCartContext.Provider>
  );
}

export function useInRoomCart(): InRoomCartContextValue {
  const ctx = useContext(InRoomCartContext);
  if (!ctx) {
    throw new Error('useInRoomCart must be used inside InRoomCartProvider');
  }
  return ctx;
}
