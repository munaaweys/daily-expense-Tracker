const {test} = require("node:test");
const assert = require("node:assert");
//import function
const {calculateRemainingBudget,calculateTotalExpenses} = require("./logic.js")

// Test for calculateTotalExpenses function
test("calculateTotalExpenses should return the correct total expenses", () => {
    const expenses = [
        { expenseValue: "100" },
        { expenseValue: "200" },
        { expenseValue: "300" }
    ];
    const total = calculateTotalExpenses(expenses);
    assert.strictEqual(total, 600);
});

// Test for calculateRemainingBudget function
test("calculateRemainingBudget should return the correct remaining budget", () => {
    const budget = 1000;
    const expenses = [
        { expenseValue: "100" },
        { expenseValue: "200" },
        { expenseValue: "300" }
    ];
    const remaining = calculateRemainingBudget(budget, expenses);
    assert.strictEqual(remaining, 400);
});

console.log('Test file loaded successfully.');