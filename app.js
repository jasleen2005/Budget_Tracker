
let expenses = [];
let totalAmount = 0;

const categorySelect = document.getElementById('category-select');
const amountInput = document.getElementById('amount-inp');
const dateInput = document.getElementById('date-inp');
const addBtn = document.getElementById('add-btn');
const expensesTableBody = document.getElementById('expense-table-body');
const totalAmountCell = document.getElementById('total-amount');

// Expense Data for Chart
let expenseData = {
    "Food": 0,
    "Rent": 0,
    "Travel": 0,
    "Stationary": 0,
    "Entertainment": 0,
    "Others": 0
};

 
 const ctx = document.getElementById("expenseChart").getContext("2d");
 let expenseChart = new Chart(ctx, {
     type: "pie",
     data: {
         labels: Object.keys(expenseData),
         datasets: [{
             data: Object.values(expenseData),
             backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4CAF50", "#9966FF", "#FF9966"]
         }]
     },
     options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom', // Move labels below chart
                labels: {
                    font: {
                        size: 14
                    },
                    padding: 15, // Add spacing between labels
                    boxWidth: 20 // Reduce box size for better readability
                }
            }
        }
    }
     
     
 });












// Function to Update Chart
function updateChart() {
    expenseChart.data.datasets[0].data = Object.values(expenseData);
    expenseChart.update();
}

// Function to Render Table and Update Chart
function renderTable() {
    expensesTableBody.innerHTML = '';
    totalAmount = 0;

    // Reset expenseData before recalculating
    Object.keys(expenseData).forEach(category => {
        expenseData[category] = 0;
    });

    expenses.forEach((expense, index) => {
        totalAmount += expense.amount;
        expenseData[expense.category] += expense.amount; // Update expenseData

        const newRow = expensesTableBody.insertRow();
        newRow.innerHTML = `
            <td>${expense.category}</td>
            <td>${expense.amount}</td>
            <td>${expense.date}</td>
            <td><button class="delete-btn btn btn-danger">Delete</button></td>
        `;

        // Delete Expense
        newRow.querySelector('.delete-btn').addEventListener('click', () => {
            expenses.splice(index, 1);
            renderTable();
            alert('Expense deleted successfully!');
        });
    });

    totalAmountCell.textContent = totalAmount;

    // Update Chart after changes
    updateChart();
}

// Function to Add Expense
addBtn.addEventListener('click', () => {
    const category = categorySelect.value;
    const amount = parseFloat(amountInput.value);
    const date = dateInput.value;

    if (!category || isNaN(amount) || amount <= 0 || !date) {
        alert('Please fill all fields with valid data!');
        return;
    }

    expenses.push({ category, amount, date });
    renderTable();
    alert('Expense added successfully!');

    amountInput.value = '';
    dateInput.value = '';
});

// Initial Render
renderTable();
