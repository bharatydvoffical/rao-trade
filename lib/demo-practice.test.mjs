import assert from "node:assert/strict";
import test from "node:test";
import {
  parsePracticeAmount,
  readPracticeOrders,
  PRACTICE_ORDERS_STORAGE_KEY,
  savePracticeOrders,
} from "./demo-practice.mjs";

test("parsePracticeAmount accepts positive finite amounts", () => {
  assert.equal(parsePracticeAmount("500"), 500);
  assert.equal(parsePracticeAmount(12.5), 12.5);
});

test("parsePracticeAmount rejects empty, non-positive, and invalid amounts", () => {
  for (const value of ["", "abc", "Infinity", "0", "-1", 0, -5, Number.NaN]) {
    assert.equal(parsePracticeAmount(value), null);
  }
});

test("readPracticeOrders returns an empty list when there is no saved history", () => {
  assert.deepEqual(readPracticeOrders({ getItem: () => null }), []);
});

test("readPracticeOrders validates and returns saved demo orders", () => {
  const order = {
    id: "order-1",
    side: "BUY",
    symbol: "NIFTY 50",
    amount: 500,
    time: "10:30",
  };
  const storage = {
    getItem: (key) => (key === PRACTICE_ORDERS_STORAGE_KEY ? JSON.stringify([order]) : null),
  };

  assert.deepEqual(readPracticeOrders(storage), [order]);
});

test("savePracticeOrders persists valid activity for later sessions", () => {
  const values = new Map();
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
  const order = {
    id: "order-1",
    side: "SELL",
    symbol: "GOLD",
    amount: 250,
    time: "11:15",
  };

  savePracticeOrders(storage, [order]);
  assert.deepEqual(readPracticeOrders(storage), [order]);
});

test("readPracticeOrders throws on corrupted or invalid saved history", () => {
  assert.throws(
    () => readPracticeOrders({ getItem: () => "not-json" }),
    SyntaxError,
  );
  assert.throws(
    () => readPracticeOrders({ getItem: () => JSON.stringify([{ side: "BUY" }]) }),
    /invalid format/,
  );
  assert.throws(() => savePracticeOrders({ setItem: () => {} }, [{}]), /invalid format/);
});
