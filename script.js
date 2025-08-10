// defines the Budget class
class Budget {
  constructor() {
  this.income = []; // created array to store income
  this.expenses = [];
  this.totalIncome = 0; 
  this.totalExpenses = 0; 
  }
  // method to add income
  addIncome(description, amount) {
    if(description && amount > 0) {//validates the input
      this.income.push({ description, amount }); // adds income
      this.totalIncome += amount; // updates total income by using an addition assignment operator
      this.updateUI(); // updates UI
    } else {
      console.log('Invalid income input'); //handles invalid input
    }
  }
  // method to add expense
  addExpense(description, amount) {
    if (description && amount > 0) { 
      this.expenses.push({ description, amount }); 
      this.totalExpenses += amount; 
      this.updateUI(); 
    } else {
      console.log('Invalid expense input'); 
    }
   }
   // method to calculate total
   calculateTotal(arr){
    return arr.reduce((total, item) => total + item.amount, 0);
   }
   //method to update the page
   updateUI(){
    //display the total income, expenses, and budget 
    document.getElementById('total-income').innerText = this.totalIncome; 
    document.getElementById('total-expenses').innerText = this.totalExpenses;
    document.getElementById('total-budget').innerText = this.totalIncome - this.totalExpenses; 
   }
}
const budget = new Budget(); // creates new Budget object


                                                                                                        
                                           