let expenseName = document.querySelector("#expenseName");
let expenseAmount = document.querySelector("#expenseAmount");
let expenseDate = document.querySelector("#expenseDate");
let expenseList = document.querySelector("#expenseList");
let addExpense = document.querySelector("#addExpense");
let totalExpenseContainer = document.querySelector("#totalExpense");
let monthFilter = document.querySelector("#monthFilter");



let expenseArray = JSON.parse(localStorage.getItem("expenseArray")) || [];


let renderUI = (expenseArray) => {
    expenseList.innerHTML = "";
    let totalExpense = 0;

    expenseArray.forEach((expenses) => {

        totalExpense += Number(expenses.amount);

        let expenseItem = document.createElement("div");
        expenseItem.classList.add("expense-item");

        let h4 = document.createElement("h4");
        let p = document.createElement("p");

        let span = document.createElement("span");
        span.classList.add("amount");

        h4.innerText = "Expense Name : " + expenses.name;
        p.innerText = "Expense Date : " + new Date(expenses.date).toLocaleDateString();
        span.innerText = "Expense Amount : ₹" + expenses.amount;


        expenseItem.append(h4, p, span);
        expenseList.appendChild(expenseItem);
    })
    totalExpenseContainer.innerHTML = totalExpense;
}

addExpense.addEventListener("click", (e) => {
    let name = expenseName.value;
    let amount = expenseAmount.value;
    let date = new Date(expenseDate.value);
    let month = date.getMonth();


    if (!name || !amount || !expenseDate.value) {
        alert("Please fill all fields");
        return;
    }

    if (amount <= 0) {
        alert("Amount should be greater than 0");
        return;
    }

    let expenseObj = {
        name,
        amount,
        date,
        month,
    };

    expenseArray.push(expenseObj);
    localStorage.setItem("expenseArray", JSON.stringify(expenseArray));

    renderUI(expenseArray);

    expenseName.value = "";
    expenseAmount.value = "";
    expenseDate.value = "";
    console.log(expenseArray);
});


monthFilter.addEventListener("change", (e) => {

    if (e.target.value === "") {
        renderUI(expenseArray);
        return;
    }

    let selectedMonth = Number(e.target.value);
    let filteredExpenseData = expenseArray.filter((expenseData) => {
        return expenseData.month === selectedMonth;
    });

    if (filteredExpenseData.length > 0) {
        renderUI(filteredExpenseData);
    } else {
        expenseList.innerHTML = "No Expense For This Month";
        totalExpenseContainer.innerHTML = 0;
    }
})


renderUI(expenseArray);