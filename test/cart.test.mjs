import assert from "node:assert/strict";
import test from "node:test";
import { subtotal } from "../src/cart.mjs";

test("subtotal multiplies price by quantity", () => {
  assert.equal(subtotal([{ price: 50, quantity: 2 }, { price: 100, quantity: 1 }]), 200);
});

test("applyDiscount takes a percentage off", async () => {
  const { applyDiscount } = await import("../src/cart.mjs");
  assert.equal(applyDiscount(200, 10), 180);
});
