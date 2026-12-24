const { Command } = require('commander');
const fs = require('fs');


const program = new Command();

function getExpenses() {
  return JSON.parse(fs.readFileSync('./data/exp.json', 'utf8'));
}

function addexpense(description, amount) {
    const expenses = getExpenses();
    const id = expenses.length === 0 ? 1: Math.max(...expenses.map(expense => expense.id)) + 1;
    console.log('Adding expense...');  
    console.log(`Expense added: ${id} , ${description} , Rs.${amount}`);
    const expense = {
        id: id,
        description: description,
        amount: Number(amount)
    };

    expenses.push(expense);
    fs.writeFileSync(
        './data/exp.json',
      JSON.stringify(expenses, null, 2)
    );

    console.log('expense added successfully.');  
}

function deletebyid(id){
    const expenses=getExpenses();
    const exist=expenses.find(expense=>expense.id==Number(id));
    if(!exist){
        console.log("Does not exsist");
        return;
    }
    const n=expenses.filter(expense => expense.id !== Number(id));
     console.log('expense deleted sucessfull')

    fs.writeFileSync(
        './data/exp.json',
      JSON.stringify(n, null, 2)
    );
}

function listall(){
  const expenses=getExpenses();
  if(expenses.length==0){
    console.log("No expenses found");
    return;
  } 
  expenses.forEach(expense => {
    console.log(`ID: ${expense.id}, Description: ${expense.description}, Amount: Rs.${expense.amount}`);
  });
}
function sum(){
  const expenses=getExpenses();
  let t=0;
  expenses.forEach(expense => {
    t += expense.amount;
  });
  console.log(`Total expenses: Rs.${t}`);
}
program
  .name('expense-tracker')
  .description('A simple expense tracker')
  .version('1.0.0');

program
  .command('add')
  .option('--description <description>')
  .option('--amount <amount>')
  .action((option) => {
    if(!option.description || !option.amount || isNaN(option.amount) ||option.amount<=0) {
      console.error('Please provide both description and amount.');
      return;  
    }
    addexpense(option.description, option.amount);
  })
  .version('1.0.0');

program
  .command('delete')
  .option('--id <id>')
  .action((option) => {
        deletebyid(option.id)
    })
  .description('delete expenses')
    .version('1.0.0')
program
  .command('list')
  .action(()=>{
    listall();
  }
  )
  .version('1.0.0')
program
  .command('summery')
  .action(()=>{
    sum();
  }
  )
  .version('1.0.0')

program.parse();