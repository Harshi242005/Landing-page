const transactions = [
  { id: 1, title: "Freelance Web Project", amount: 15000, type: "income", category: "Work" },
  { id: 2, title: "Grocery Shopping", amount: "2450.50", type: "expense", category: "Food" }, // String amount
  { id: 3, title: "Internet Bill", amount: 999, type: "expense", category: "Utilities" },
  { id: 4, title: "UI Design Gig", amount: "5000", type: "income", category: "Work" },      // String amount
  { id: 5, title: "Dinner Out", amount: 1200, type: "expense", category: "Food" },
  { id: 6, title: "Invalid Entry", amount: "abc", type: "expense", category: "Misc" }      // Invalid data test
];

function generateExpenseReport(dataList) {
  let totalIncome = 0;
  let totalExpenses = 0;
  const categorySummary = {}; 

  for (const item of dataList) {
    const cleanAmount = Number(item.amount);

    if (Number.isNaN(cleanAmount) || cleanAmount <= 0) {
      console.warn(`Skipping invalid transaction: "${item.title}" (Amount: ${item.amount})`);
      continue; 
    }

    if (item.type === "income") {
      totalIncome += cleanAmount; 
    } else if (item.type === "expense") {
      totalExpenses += cleanAmount;

      if (!categorySummary[item.category]) {
        categorySummary[item.category] = 0; 
      }
      categorySummary[item.category] += cleanAmount;
    }
  }

  const netBalance = totalIncome - totalExpenses;

  return {
    totalIncome,
    totalExpenses,
    netBalance,
    categorySummary
  };
}

function printReport(report) {
  console.log("====================================");
  console.log("CONSOLE EXPENSE CALCULATOR REPORT");
  console.log("====================================");
  console.log(`Total Income:   ₹${report.totalIncome.toFixed(2)}`);
  console.log(`Total Expenses: ₹${report.totalExpenses.toFixed(2)}`);
 
  // Ternary operator for conditional status message
  const status = report.netBalance >= 0 ? "Surplus" : "Deficit";
  console.log(`Net Balance:    ₹${report.netBalance.toFixed(2)} (${status})`);
 
  console.log("\n--- Expenses by Category ---");
  // Loop through object keys using for...in
  for (const category in report.categorySummary) {
    console.log(`• ${category}: ₹${report.categorySummary[category].toFixed(2)}`);
  }
  console.log("====================================");
}

const finalReport = generateExpenseReport(transactions);
printReport(finalReport);
