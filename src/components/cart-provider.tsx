import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartLine = {
  productId: string;
  quantity: number;
};

type CartContextValue = {
  lines: CartLine[];
  itemCount: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "yarn-wonder-bag";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const validLines = parsed.filter(
            (line): line is CartLine =>
              typeof line === "object" &&
              line !== null &&
              "productId" in line &&
              typeof line.productId === "string" &&
              "quantity" in line &&
              typeof line.quantity === "number" &&
              Number.isInteger(line.quantity) &&
              line.quantity > 0 &&
              line.quantity <= 10,
          );
          setLines(validLines);
        }
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [hydrated, lines]);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
      isOpen,
      setIsOpen,
      addItem: (productId) => {
        setLines((current) => {
          const existing = current.find((line) => line.productId === productId);
          if (existing) {
            return current.map((line) =>
              line.productId === productId
                ? { ...line, quantity: Math.min(10, line.quantity + 1) }
                : line,
            );
          }
          return [...current, { productId, quantity: 1 }];
        });
        setIsOpen(true);
      },
      removeItem: (productId) => {
        setLines((current) => current.filter((line) => line.productId !== productId));
      },
      updateQuantity: (productId, quantity) => {
        if (quantity < 1) {
          setLines((current) => current.filter((line) => line.productId !== productId));
          return;
        }
        setLines((current) =>
          current.map((line) =>
            line.productId === productId
              ? { ...line, quantity: Math.min(10, quantity) }
              : line,
          ),
        );
      },
      clearCart: () => setLines([]),
    }),
    [isOpen, lines],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
