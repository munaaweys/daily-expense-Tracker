const infoDIV = document.getElementById("info");
const budgetform = document.getElementById("budget-form");
const budgetAmmount = document.getElementById("budget");
const expenseform = document.getElementById("expense-form");
const expenseAmmount = document.getElementById("expense_ammount");
const category = document.getElementById("category");
const totalbudget = document.getElementById("total-budget");
const totalexpenses = document.getElementById("total-expenses");
const remainingbudget = document.getElementById("remaining-budget");
const expenseHistory = document.getElementById("expense-history");
// display none
infoDIV.style.display = "none";

//variables to store budget and expenses
let budget = 0;
let expenses = [];

//add event listener to the button of setting budget
budgetform.addEventListener("submit", function (e) {
    e.preventDefault();
    // get the budget amount
    budget = budgetAmmount.value;
    
});
//add event listener to the button of adding expense
expenseform.addEventListener("submit", function (e) {
    e.preventDefault(); 
    //check if budget is set
    if (budget === 0) {
        alert("Please set your budget first.");
        return;
    }
    // get the expense amount
    let expenseValue = expenseAmmount.value;
    // get the category
    let categoryValue = category.value;
    expenses.push({ expenseValue, categoryValue });
    
    // calculate total expenses
    let totalExpenses = calculateTotalExpenses(expenses);
    // calculate remaining budget
    let remainingBudget = calculateRemainingBudget(budget, expenses);

   //display the infoDIV
   infoDIV.style.display = "";
   //update the total budget
    totalbudget.innerHTML = budget;
    //update the total expenses
    totalexpenses.innerHTML = totalExpenses
    
    remainingbudget.innerHTML = remainingBudget;
    remainingbudget.style.color = remainingBudget < 0 ? "red" : "green";

    //expense history
    let expenseItem = document.createElement("li");
    expenseItem.innerHTML = `${categoryValue}: ${expenseValue}`;
    expenseHistory.appendChild(expenseItem);
    


});

function calculateTotalExpenses() {
    let total = 0;
    expenses.forEach(expense => {
        total += parseFloat(expense.expenseValue);
    });
    return total;
}
 