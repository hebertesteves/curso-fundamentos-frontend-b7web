const transactions = [
    { type: "income", amount: 5500 },
    { type: "expense", amount: 1200 },
    { type: "expense", amount: 350 },
    { type: "income", amount: 800 },
    { type: "expense", amount: 450 },
    { type: "expense", amount: 200 }
];

const generateFinancialReport = transactions => {
    const calculeTotal = type => transactions
                    .filter(transaction => transaction.type.trim().toLowerCase() === type)
                    .reduce((total, transactions) => total + transactions.amount, 0);

    const totalIncome = calculeTotal("income");
    const totalExpense = calculeTotal("expense");
    const balance = totalIncome - totalExpense;
    const transactionCount = transactions.length;

    return {
        totalIncome,
        totalExpense,
        balance,
        transactionCount
    };
};

console.log(generateFinancialReport(transactions));
