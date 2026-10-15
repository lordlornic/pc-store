import { useEffect, useState } from "react";
import ServiceOrderContext from "./ServiceOrderStore";

const STORAGE_KEY = "techforge_service_order";

function readSavedOrder() {
  try {
    const savedOrder = localStorage.getItem(STORAGE_KEY);
    if (!savedOrder) return { city: "", items: [] };

    const parsedOrder = JSON.parse(savedOrder);
    return {
      city: typeof parsedOrder.city === "string" ? parsedOrder.city : "",
      items: Array.isArray(parsedOrder.items) ? parsedOrder.items : [],
    };
  } catch {
    return { city: "", items: [] };
  }
}

export function ServiceOrderProvider({ children }) {
  const [order, setOrder] = useState(readSavedOrder);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Keep the in-memory order usable when browser storage is unavailable.
    }
  }, [order]);

  const setCity = (city) => setOrder((current) => ({ ...current, city }));

  const toggleService = (service, source) => {
    const key = `${source}:${service.id}`;
    setOrder((current) => {
      const exists = current.items.some((item) => item.key === key);
      return {
        ...current,
        items: exists
          ? current.items.filter((item) => item.key !== key)
          : [...current.items, { ...service, key, source }],
      };
    });
  };

  const removeService = (key) =>
    setOrder((current) => ({
      ...current,
      items: current.items.filter((item) => item.key !== key),
    }));

  return (
    <ServiceOrderContext.Provider
      value={{ ...order, setCity, toggleService, removeService }}
    >
      {children}
    </ServiceOrderContext.Provider>
  );
}
