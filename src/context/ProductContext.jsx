import { createContext, useEffect, useMemo, useReducer } from "react";
import { STORAGE_KEYS } from "@/utils/constants";
import { seedPublishedStatus } from "@/utils/formatters";

export const ProductContext = createContext(null);

// overrides shape: { [productId]: boolean }  (true = published, false = hidden)
// A product with no entry here falls back to its deterministic seed status.
function loadOverrides() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HIDDEN_PRODUCTS);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function overridesReducer(state, action) {
  switch (action.type) {
    case "TOGGLE": {
      const { productId, currentStatus } = action.payload;
      return { ...state, [productId]: !currentStatus };
    }
    case "SET": {
      const { productId, status } = action.payload;
      return { ...state, [productId]: status };
    }
    case "RESET":
      return {};
    default:
      return state;
  }
}

export function ProductProvider({ children }) {
  const [overrides, dispatch] = useReducer(
    overridesReducer,
    undefined,
    loadOverrides,
  );

  // Persist on every change - this is what makes the publish toggle
  // "store state locally" across reloads without a backend.
  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.HIDDEN_PRODUCTS,
      JSON.stringify(overrides),
    );
  }, [overrides]);

  const value = useMemo(() => {
    const isPublished = (product) => {
      if (Object.prototype.hasOwnProperty.call(overrides, product.id)) {
        return overrides[product.id];
      }
      return seedPublishedStatus(product.id);
    };

    const togglePublished = (product) => {
      dispatch({
        type: "TOGGLE",
        payload: { productId: product.id, currentStatus: isPublished(product) },
      });
    };

    return { overrides, isPublished, togglePublished };
  }, [overrides]);

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
}
