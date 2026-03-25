import { describe, it, expect, beforeEach, vi } from "vitest";
import { useCartStore } from "@/store/cart";

// Mock the localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
});

describe("useCartStore", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart();
  });

  it("should add an item to the cart", () => {
    const product = {
      id: 1,
      title: "Test Product",
      price: 10,
      description: "Test description",
      category: "electronics",
      image: "https://example.com/image.jpg",
      rating: { rate: 4.5, count: 10 },
    };

    useCartStore.getState().addItem(product);
    const { items } = useCartStore.getState();

    expect(items).toHaveLength(1);
    expect(items[0].id).toBe(1);
    expect(items[0].quantity).toBe(1);
  });

  it("should increment quantity if same item is added twice", () => {
    const product = {
      id: 1,
      title: "Test Product",
      price: 10,
      description: "Test description",
      category: "electronics",
      image: "https://example.com/image.jpg",
      rating: { rate: 4.5, count: 10 },
    };

    useCartStore.getState().addItem(product);
    useCartStore.getState().addItem(product);
    const { items } = useCartStore.getState();

    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it("should calculate the correct total", () => {
    const p1 = {
      id: 1,
      title: "Product 1",
      price: 10,
      description: "",
      category: "",
      image: "",
      rating: { rate: 0, count: 0 },
    };
    const p2 = {
      id: 2,
      title: "Product 2",
      price: 20,
      description: "",
      category: "",
      image: "",
      rating: { rate: 0, count: 0 },
    };

    useCartStore.getState().addItem(p1);
    useCartStore.getState().addItem(p2);
    useCartStore.getState().updateQuantity(p1.id, 2);

    expect(useCartStore.getState().getTotal()).toBe(40);
  });
});
