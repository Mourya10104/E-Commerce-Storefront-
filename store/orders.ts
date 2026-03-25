import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/types";

export interface Order {
  id: string;
  items: {
    product: Product;
    quantity: number;
  }[];
  total: number;
  date: string;
  status: "processing" | "shipped" | "delivered";
}

interface OrdersState {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
}

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set) => ({
      orders: [],
      addOrder: (order) => {
        set((state) => ({ orders: [order, ...state.orders] }));
      },
      updateOrderStatus: (orderId, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, status } : order
          ),
        }));
      },
    }),
    {
      name: "orders-storage",
    }
  )
);
