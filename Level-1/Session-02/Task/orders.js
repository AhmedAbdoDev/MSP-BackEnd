const fs = require("node:fs/promises");

/**
 * 1. Validates the order ID.
 * - Wait 500ms.
 * - If orderId <= 0 or not a number, throw an Error("Invalid order ID").
 * - Otherwise, return { orderId, status: "validated" } (or true).
 */
async function validateOrder(orderId) {
  // TODO: Implement validation logic
}

/**
 * 2. Simulates preparing food.
 * - Wait 1500ms.
 * - Return { orderId, status: "prepared" } (or "cooked").
 */
async function prepareFood(orderId) {
  // TODO: Implement food preparation logic
}

/**
 * 3. Simulates packing the order.
 * - Wait 700ms.
 * - Return { orderId, status: "packed" } (or "completed").
 */
async function packOrder(orderId) {
  // TODO: Implement packing logic
}

/**
 * 4. Runs the full pipeline for a single order (validate -> prepare -> pack).
 * - Must NOT throw on invalid orders (catch error & log failure).
 * - Append result to "./order_log.txt".
 * - Return { orderId, status: "completed" } on success,
 *   or { orderId, status: "failed", error: err.message } on failure.
 */
async function processSingleOrder(orderId) {
  // TODO: Implement single order pipeline + logging
}

/**
 * 5. Processes multiple orders concurrently (in parallel).
 * - Use Promise.allSettled so one failed order doesn't stop the rest.
 * - Return the results array.
 */
async function processBatch(orders) {
  // TODO: Implement batch processing
}

module.exports = {
  validateOrder,
  prepareFood,
  packOrder,
  processSingleOrder,
  processBatch,
};
