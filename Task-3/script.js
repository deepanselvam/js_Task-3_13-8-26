function employee() {
  let name = prompt("Enter employee name:");
  let age = Number(prompt("Enter age:"));
  let experience = Number(prompt("Enter experience (years):"));
  let salary = Number(prompt("Enter salary:"));
 
  if (age >= 21 && experience >= 1 && salary >= 20000) {
    console.log("Employee is eligible");
  } else if (age < 21) {
    console.log("Not eligible: Age must be at least 21");
  } else if (experience < 1) {
    console.log("Not eligible: Experience must be at least 1 year");
  } else if (salary < 20000) {
    console.log("Not eligible: Salary must be at least 20,000");
  }
}

// employee()


//Task-2

function withdraw() {
  let balance = 10000;
  let amount = Number(prompt("Enter withdrawal amount:"));
 
  if (amount <= 0) {
    console.log("Invalid amount: must be greater than 0");
  } else if (amount > balance) {
    console.log("Invalid amount: exceeds available balance");

  } else if (amount % 100 !== 0) {
    console.log("Invalid amount: must be a 100,200,300... of 100");
  } 
  
  else {
    balance = balance - amount;
    console.log("Withdrawal successful..!");
    console.log(`Remaining balance: ${balance}`);
  }
}

//withdraw()

//Task-3

function loginSystem() {
  const R_Username = "admin";
  const R_Password = "12345";
 
  let attempts = 0;
  let loggedIn = false;
 
  while (attempts < 3) {    //three time the loop run
    let username = prompt("Enter username:");
    let password = prompt("Enter password:");
    attempts++;
 
    if (username === R_Username && password === R_Password) {
      loggedIn = true;
      console.log("Login successful");
      break;
    } 
    else {
      console.log(`Wrong username or password. Attempt ${attempts} of 3`);
    }
  }
 
  if (!loggedIn) {
    console.log("Account locked");
  }
}

//loginSystem()


//Taask-4

function studentGrade() {
  let math = Number(prompt("Enter Math marks:"));
  let english = Number(prompt("Enter English marks:"));
  let science = Number(prompt("Enter Science marks:"));
  let social = Number(prompt("Enter Social marks:"));
  let computer = Number(prompt("Enter Computer marks:"));
 
  let total = math + english + science + social + computer;
  let average = total / 5;
  let grade;
 
  if (average >= 90) {
    grade = "A";
  } else if (average >= 80) {
    grade = "B";
  } else if (average >= 70) {
    grade = "C";
  } else if (average >= 60) {
    grade = "D";
  } else {
    grade = "F";
  }
 
  console.log("Total = " + total);
  console.log("Average = " + average);
  console.log("Grade = " + grade);
}

// studentGrade()


//Task-5

function numberPatterns() {

  console.log("Ascending:");
  for (let i = 1; i <= 5; i++) {
    console.log(i);
  }
 
  console.log("Descending:");
  let j=5
  while(j>= 1) {
    console.log(j);
    j--;
  }
   
}

//numberPatterns()


// Task-6
function shoppingCart() {
  let products = ["Laptop", "Mouse", "Keyboard", "Monitor"];
  let prices = [50000, 1000, 2000, 15000];
  let total = 0;
 
  for (let i = 0; i < products.length; i++) {
    console.log(products[i] + " - ₹" + prices[i]);
    total += prices[i];
  }
 
  console.log("Total = ₹" + total);
}

// shoppingCart()


//Task-7

function employeeObject() {
  let employee = {
    name: "deepan",
    empId: "STK-101",
    role: "Full stack developer",
    salary: 45000
  };
 
  for (let key in employee) {
    console.log(`${key} : ${employee[key]}`);  //key='name'  :  employee[name]= "deepan"--> (name="deepan")
  }
 
  function calculateBonus(emp) {
    if (emp.salary >= 40000) {
      return 5000;
    } else {
      return 3000;
    }
  }
 
  console.log("Bonus = " + calculateBonus(employee));
}

// employeeObject()


//Task-9

function add(a, b) { return a + b; }
function sub(a, b) { return a - b; }
function mul(a, b) { return a * b; }
function div(a, b) { return a / b; }
 
function calculate(callback, a, b) {
  return callback(a, b);
}
 
function callbackCalculator() {
  console.log(calculate(add, 20, 10)); //(callback=add,a=20,b=10)-->30 
  console.log(calculate(sub, 20, 10)); // 10
  console.log(calculate(mul, 20, 10)); // 200
  console.log(calculate(div, 20, 10)); // 2
}

callbackCalculator()