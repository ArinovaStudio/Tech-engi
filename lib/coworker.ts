// "Co-worker for a day": one verified engineer for a full working day at a flat rate.
// Shared by client components and API routes, so keep this file free of server imports.
export const COWORKER_DAY_RATE = 3480;
export const COWORKER_MAX_DAYS = 10;

export const coWorkerBudget = (days: number) => COWORKER_DAY_RATE * days;

/** A co-worker booking is a whole number of days at exactly the day rate. */
export function isValidCoWorkerBudget(budget: number) {
  return (
    Number.isInteger(budget) &&
    budget >= COWORKER_DAY_RATE &&
    budget % COWORKER_DAY_RATE === 0 &&
    budget / COWORKER_DAY_RATE <= COWORKER_MAX_DAYS
  );
}

export const COWORKER_BUDGET_MESSAGE = `Co-worker for a day is a fixed ₹${COWORKER_DAY_RATE.toLocaleString("en-IN")} per day`;
