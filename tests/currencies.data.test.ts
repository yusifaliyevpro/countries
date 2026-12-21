import { CURRENCY_CODES } from "../src/data/currency_codes";
import { rc } from "./client";
import { findDrift, warnDrift } from "./drift";

// Only backs autocomplete, and the API adds and drops codes at will, so drift warns.
test("CURRENCY_CODES is compared with the live symbols catalog", async () => {
  const result = await rc.getCurrencies();
  if (!result.success) throw result.error;

  const present = new Set(result.currencies.map((c) => c.code));
  expect(present.size).toBeGreaterThan(0);
  warnDrift(findDrift("CURRENCY_CODES", CURRENCY_CODES, present));
});
