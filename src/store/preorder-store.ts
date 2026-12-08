"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { TimingWindow } from "@/data/menu";

export interface CartAddon {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  key: string;
  id: string;
  name: string;
  basePrice: number;
  image: string;
  timing: TimingWindow;
  qty: number;
  isJain: boolean;
  addons: CartAddon[];
  note?: string;
}

export interface SubmittedOrder {
  orderId: string;
  customerName: string;
  customerPhone: string;
  orderMode: "pickup" | "dine-in";
  timeSlot: string;
  tableNumber?: string;
  seatingPreference?: string;
  notes?: string;
  items: CartItem[];
  total: number;
  createdAt: string;
  paymentMethod: "Pay at Counter";
}

export interface AddedToast {
  id: number;
  name: string;
  qty: number;
}

interface PreOrderState {
  items: CartItem[];
  orders: SubmittedOrder[];
  activeTicket: SubmittedOrder | null;
  tableNumber: string | null;
  lastAddedToast: AddedToast | null;
  isBagOpen: boolean;
  isOrdersOpen: boolean;
  isSearchOpen: boolean;
  addItem: (item: Omit<CartItem, "key" | "qty">, qty?: number) => void;
  updateQty: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearBag: () => void;
  setTableNumber: (table: string | null) => void;
  clearToast: () => void;
  submitOrder: (details: {
    customerName: string;
    customerPhone: string;
    orderMode: "pickup" | "dine-in";
    timeSlot: string;
    tableNumber?: string;
    seatingPreference?: string;
    notes?: string;
  }) => SubmittedOrder;
  setBagOpen: (open: boolean) => void;
  setOrdersOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setActiveTicket: (ticket: SubmittedOrder | null) => void;
}

function buildItemKey(item: Omit<CartItem, "key" | "qty">): string {
  const addonIds = item.addons
    .map((a) => a.id)
    .sort()
    .join(",");
  const noteKey = (item.note ?? "").trim().toLowerCase();
  return `${item.id}::jain=${item.isJain ? "1" : "0"}::addons=${addonIds}::note=${noteKey}`;
}

export function getItemUnitPrice(item: Pick<CartItem, "basePrice" | "addons">): number {
  const addonsSum = item.addons.reduce((sum, a) => sum + a.price, 0);
  return item.basePrice + addonsSum;
}

export const usePreOrderStore = create<PreOrderState>()(
  persist(
    (set, get) => ({
      items: [],
      orders: [],
      activeTicket: null,
      tableNumber: null,
      lastAddedToast: null,
      isBagOpen: false,
      isOrdersOpen: false,
      isSearchOpen: false,

      addItem: (itemInput, qty = 1) => {
        const key = buildItemKey(itemInput);
        const toastId = Date.now();
        set((state) => {
          const existing = state.items.find((i) => i.key === key);
          const nextItems = existing
            ? state.items.map((i) =>
                i.key === key ? { ...i, qty: i.qty + qty } : i
              )
            : [...state.items, { ...itemInput, key, qty }];
          return {
            items: nextItems,
            lastAddedToast: { id: toastId, name: itemInput.name, qty },
          };
        });
      },

      updateQty: (key, delta) => {
        set((state) => ({
          items: state.items
            .map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i))
            .filter((i) => i.qty > 0),
        }));
      },

      removeItem: (key) => {
        set((state) => ({
          items: state.items.filter((i) => i.key !== key),
        }));
      },

      clearBag: () => set({ items: [] }),

      setTableNumber: (table) => set({ tableNumber: table }),

      clearToast: () => set({ lastAddedToast: null }),

      submitOrder: (details) => {
        const currentItems = get().items;
        const total = currentItems.reduce(
          (sum, item) => sum + getItemUnitPrice(item) * item.qty,
          0
        );
        const randomCode = Math.floor(1000 + Math.random() * 9000);
        const ticket: SubmittedOrder = {
          orderId: `STR-${randomCode}`,
          customerName: details.customerName.trim(),
          customerPhone: details.customerPhone.trim(),
          orderMode: details.orderMode,
          timeSlot: details.timeSlot,
          tableNumber: details.tableNumber || undefined,
          seatingPreference: details.seatingPreference,
          notes: details.notes?.trim() || undefined,
          items: currentItems,
          total,
          createdAt: new Date().toISOString(),
          paymentMethod: "Pay at Counter",
        };
        set((state) => ({
          orders: [ticket, ...state.orders].slice(0, 10),
          activeTicket: ticket,
          items: [],
        }));
        return ticket;
      },

      setBagOpen: (open) => set({ isBagOpen: open }),
      setOrdersOpen: (open) => set({ isOrdersOpen: open }),
      setSearchOpen: (open) => set({ isSearchOpen: open }),
      setActiveTicket: (ticket) => set({ activeTicket: ticket }),
    }),
    {
      name: "stories-cafe-preorder-v1",
      partialize: (state) => ({
        items: state.items,
        orders: state.orders,
        tableNumber: state.tableNumber,
      }),
    }
  )
);
