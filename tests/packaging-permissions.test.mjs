import assert from "node:assert/strict";
import test from "node:test";
import {
  ALL_ROLES,
  CAN_MANAGE_RECIPES,
  CAN_APPROVE_RECIPES,
  CAN_VIEW_RECIPES,
  hasAny,
} from "../src/lib/permissions.ts";

test("only Management and Super Admin can edit or approve packaging", () => {
  for (const role of ALL_ROLES) {
    const senior = role === "management" || role === "super_admin";
    assert.equal(hasAny([role], CAN_MANAGE_RECIPES), senior, role);
    assert.equal(hasAny([role], CAN_APPROVE_RECIPES), senior, role);
  }
  assert.equal(hasAny([], CAN_MANAGE_RECIPES), false);
  assert.equal(hasAny(["production", "management"], CAN_MANAGE_RECIPES), true);
});

test("staff who used Packaging Setup retain access to the screen", () => {
  for (const role of ["admin", "operations_manager", "production", "super_admin", "management"]) {
    assert.equal(hasAny([role], CAN_VIEW_RECIPES), true, role);
  }
});
