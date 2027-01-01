export const PRACTICE_ORDERS_STORAGE_KEY = "raoTradePracticeOrders";

export function parsePracticeAmount(value) {
  if (typeof value !== "string" && typeof value !== "number") return null;

  const amount = Number(value);
  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

export function readPracticeOrders(storage) {
  const serializedOrders = storage.getItem(PRACTICE_ORDERS_STORAGE_KEY);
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
