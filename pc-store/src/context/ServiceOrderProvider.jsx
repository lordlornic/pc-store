import { useEffect, useState } from "react";
import ServiceOrderContext from "./ServiceOrderStore";

const STORAGE_KEY = "techforge_service_order";
const PRICE_OVERRIDES_KEY = "techforge_service_price_overrides";

function readSavedPrices() {
  try {
    const savedPrices = JSON.parse(localStorage.getItem(PRICE_OVERRIDES_KEY) || "{}");
    return savedPrices && typeof savedPrices === "object" && !Array.isArray(savedPrices)
      ? savedPrices
      : {};
  } catch {
    return {};
  }
}

function readSavedOrder() {
  try {
    const savedOrder = localStorage.getItem(STORAGE_KEY);
    if (!savedOrder) return { city: "", items: [] };

    const parsedOrder = JSON.parse(savedOrder);
    const priceOverrides = readSavedPrices();
    return {
      city: typeof parsedOrder.city === "string" ? parsedOrder.city : "",
      items: Array.isArray(parsedOrder.items)
        ? parsedOrder.items.map((item) => ({
            ...item,
            price: Number(priceOverrides[`${item.source}:${item.id}`] ?? item.price ?? 0),
          }))
        : [],
    };
  } catch {
    return { city: "", items: [] };
  }
}

export function ServiceOrderProvider({ children }) {
  const [order, setOrder] = useState(readSavedOrder);
  const [priceOverrides, setPriceOverrides] = useState(readSavedPrices);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(order));
    } catch {
      // Keep the in-memory order usable when browser storage is unavailable.
    }
  }, [order]);

  useEffect(() => {
    try {
      localStorage.setItem(PRICE_OVERRIDES_KEY, JSON.stringify(priceOverrides));
    } catch {
      // Keep the editor usable in memory when browser storage is unavailable.
    }
  }, [priceOverrides]);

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

  const setServicePrice = (source, id, price) => {
    const key = `${source}:${id}`;
    const safePrice = Number(price);
    if (!Number.isFinite(safePrice) || safePrice < 0) return false;

    setPriceOverrides((current) => ({ ...current, [key]: safePrice }));
    setOrder((current) => ({
      ...current,
      items: current.items.map((item) =>
        item.key === key ? { ...item, price: safePrice } : item
      ),
    }));
    return true;
  };

  const resetServicePrice = (source, id, defaultPrice) => {
    const key = `${source}:${id}`;
    setPriceOverrides((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
    setOrder((current) => ({
      ...current,
      items: current.items.map((item) =>
        item.key === key ? { ...item, price: defaultPrice } : item
      ),
    }));
  };

  return (
    <ServiceOrderContext.Provider
      value={{ ...order, priceOverrides, setCity, toggleService, removeService, setServicePrice, resetServicePrice }}
    >
      {children}
    </ServiceOrderContext.Provider>
  );
}
