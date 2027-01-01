export const DEMO_SESSION_STORAGE_KEY = "raoTradeDemoSession";
export const DEMO_NAME_STORAGE_KEY = "raoTradeName";
export const PRACTICE_ORDERS_STORAGE_KEY = "raoTradePracticeOrders";

const DEMO_STORAGE_CHANGE_EVENT = "rao-trade-demo-storage-change";
const SERVER_DEMO_SNAPSHOT = JSON.stringify({
  demoSession: null,
  displayName: null,
  practiceOrders: null,
  storageError: false,
});

export function subscribeToDemoStorage(listener) {
  window.addEventListener("storage", listener);
  window.addEventListener(DEMO_STORAGE_CHANGE_EVENT, listener);

  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(DEMO_STORAGE_CHANGE_EVENT, listener);
  };
}

export function getDemoStorageSnapshot() {
  try {
    return JSON.stringify({
      demoSession: window.localStorage.getItem(DEMO_SESSION_STORAGE_KEY),
      displayName: window.localStorage.getItem(DEMO_NAME_STORAGE_KEY),
      practiceOrders: window.localStorage.getItem(PRACTICE_ORDERS_STORAGE_KEY),
      storageError: false,
    });
  } catch {
    return JSON.stringify({
      demoSession: null,
      displayName: null,
      practiceOrders: null,
      storageError: true,
    });
  }
}

export function getServerDemoStorageSnapshot() {
  return SERVER_DEMO_SNAPSHOT;
}

export function notifyDemoStorageChanged() {
  window.dispatchEvent(new Event(DEMO_STORAGE_CHANGE_EVENT));
}

export function parsePracticeAmount(value) {
  if (typeof value !== "string" && typeof value !== "number") return null;

  const amount = Number(value);
  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

export function createPracticeOrder({ amount, orderCount, side, symbol }) {
  const createdAt = new Date();
  return {
    id: `${createdAt.getTime()}-${orderCount}`,
    side,
    symbol,
    amount,
    time: createdAt.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
  };
}

export function readPracticeOrders(storage) {
  const serializedOrders = storage.getItem(PRACTICE_ORDERS_STORAGE_KEY);
  return parsePracticeOrders(serializedOrders);
}

export function parsePracticeOrders(serializedOrders) {
  if (serializedOrders === null) return [];
  const orders = JSON.parse(serializedOrders);
  if (!Array.isArray(orders) || orders.some((order) => !isPracticeOrder(order))) {
    throw new Error("Saved practice history has an invalid format.");
  }

  return orders;
}

export function savePracticeOrders(storage, orders) {
  if (!Array.isArray(orders) || orders.some((order) => !isPracticeOrder(order))) {
    throw new Error("Practice history has an invalid format.");
  }

  storage.setItem(PRACTICE_ORDERS_STORAGE_KEY, JSON.stringify(orders));
}

function isPracticeOrder(order) {
  return (
    order !== null &&
    typeof order === "object" &&
    typeof order.id === "string" &&
    (order.side === "BUY" || order.side === "SELL") &&
    typeof order.symbol === "string" &&
    typeof order.amount === "number" &&
    Number.isFinite(order.amount) &&
    order.amount > 0 &&
    typeof order.time === "string"
  );
}
