
import { describe, it, expect } from "vitest";
import analyzeImpact from "../services/impactAnalysis.js";

describe("Service Impact Analysis", () => {
  const services = [
    { id: "1", name: "Payments", dependsOn: [] },
    { id: "2", name: "Orders", dependsOn: ["1"] },
    { id: "3", name: "Notifications", dependsOn: ["2"] },
    { id: "4", name: "Authentication", dependsOn: [] },
  ];

  it("identifies direct and indirect impact", () => {
    const result = analyzeImpact(services, "1");

    expect(result.directlyAffected.map(s => s.name))
      .toEqual(["Orders"]);

    expect(result.indirectlyAffected.map(s => s.name))
      .toEqual(["Notifications"]);
  });

  it("returns empty impact for an independent service", () => {
    const result = analyzeImpact(services, "4");

    expect(result.directlyAffected).toEqual([]);
    expect(result.indirectlyAffected).toEqual([]);
  });

  it("throws an error for an unknown service", () => {
    expect(() => analyzeImpact(services, "99"))
      .toThrow("Failed service not found");
  });

it("identifies multiple direct dependents", () => {
  const services = [
    { id: "1", name: "Payments", dependsOn: [] },
    { id: "2", name: "Orders", dependsOn: ["1"] },
    { id: "3", name: "Notifications", dependsOn: ["1"] },
    { id: "4", name: "Invoices", dependsOn: ["1"] },
  ];

  const result = analyzeImpact(services, "1");

  expect(result.directlyAffected.map(s => s.name))
    .toEqual(["Orders", "Notifications", "Invoices"]);
  expect(result.indirectlyAffected).toEqual([]);
});

it("classifies services across a chain of three levels", () => {
  const services = [
    { id: "1", name: "Database", dependsOn: [] },
    { id: "2", name: "Orders", dependsOn: ["1"] },
    { id: "3", name: "Inventory", dependsOn: ["2"] },
    { id: "4", name: "Notifications", dependsOn: ["3"] },
  ];

  const result = analyzeImpact(services, "1");

  expect(result.directlyAffected.map(s => s.name))
    .toEqual(["Orders"]);
  expect(result.indirectlyAffected.map(s => s.name))
    .toEqual(["Inventory", "Notifications"]);
});

it("handles branching dependency graphs", () => {
  const services = [
    { id: "1", name: "Database", dependsOn: [] },
    { id: "2", name: "Orders", dependsOn: ["1"] },
    { id: "3", name: "Authentication", dependsOn: ["1"] },
    { id: "4", name: "Payments", dependsOn: ["2"] },
    { id: "5", name: "User Profile", dependsOn: ["3"] },
    { id: "6", name: "Reporting", dependsOn: ["4"] },
  ];

  const result = analyzeImpact(services, "1");

  expect(result.directlyAffected.map(s => s.name))
    .toEqual(["Orders", "Authentication"]);
  expect(result.indirectlyAffected.map(s => s.name))
    .toEqual(["Payments", "User Profile", "Reporting"]);
});

it("handles circular dependencies without repeating services", () => {
  const services = [
    { id: "1", name: "Database", dependsOn: [] },
    { id: "2", name: "Orders", dependsOn: ["1", "3"] },
    { id: "3", name: "Notifications", dependsOn: ["2"] },
  ];

  const result = analyzeImpact(services, "1");

  expect(result.directlyAffected.map(s => s.name))
    .toEqual(["Orders"]);
  expect(result.indirectlyAffected.map(s => s.name))
    .toEqual(["Notifications"]);
});

  
});
