function calculateTotalExpenses(expenses) {
    let total = 0;
    expenses.forEach(expense => {
        total += parseFloat(expense.expenseValue);
    });
    return total;
}
 

function calculateRemainingBudget(budget, expenses) {
    let totalExpenses = calculateTotalExpenses(expenses);
    return budget - totalExpenses;
}

if (typeof module !== "undefined") {
    module.exports = { calculateTotalExpenses, calculateRemainingBudget };
}