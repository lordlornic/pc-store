import { useContext } from "react";
import ServiceOrderContext from "./ServiceOrderStore";

export function useServiceOrder() {
  const context = useContext(ServiceOrderContext);
  if (!context) {
    throw new Error("useServiceOrder must be used within ServiceOrderProvider");
  }
  return context;
}
