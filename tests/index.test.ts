import { expect, test } from "vite-plus/test";
import interopDefault from "../src/index.ts";

test("returns non-module values as-is", () => {
  expect(interopDefault("value")).toBe("value");
});

test("returns primitive defaults", () => {
  expect(interopDefault({ default: "value", named: true })).toBe("value");
});

test("can prefer the namespace for primitive defaults", () => {
  const sourceModule = { default: "value", named: true };

  expect(interopDefault(sourceModule, { preferNamespace: true })).toBe(sourceModule);
});

test("merges named exports onto object defaults", () => {
  const defaultValue = { current: 1 };
  const sourceModule = { default: defaultValue, named: true };
  const result = interopDefault(sourceModule);

  expect(result).toBe(defaultValue);
  expect(result.named).toBe(true);
});

test("merges named exports onto function defaults", () => {
  const defaultValue = () => "default";
  const sourceModule = { default: defaultValue, named: true };
  const result = interopDefault(sourceModule);

  expect(result).toBe(defaultValue);
  expect(result()).toBe("default");
  expect(result.named).toBe(true);
});
