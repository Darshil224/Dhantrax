import { transactions, addToTransactions, removeFromTransactions, loadTransactionForEditing, updateTransaction, loadFromStorage } from "../data/transactionsData.js";


import { formatCurrency } from "../utils/money.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { categoryIcons } from "../data/categoryIcons.js";
import { categoryColors } from "../data/categoryColors.js";
import { setupExportButton } from '../utils/export.js';
import { requireAuth } from '../utils/authGuard.js'; // check login before loading page


let editingIndex = null;

//function to generate html for table and load the table on the page
function renderTableHTML(transactionsToRender){

    //checking if no transactions: then adding empty state message:-
    const tableBody = document.querySelector('.js-transaction-table-body');

    if (transactionsToRender.length === 0) {
        const message = transactions.length === 0
            ? `
                <i class="fa-solid fa-receipt" style="font-size: 32px; color: #8b4e4e; margin-bottom: 10px; display: block;"></i>
                <strong style="font-size: 16px;">No transactions yet</strong>
                <p style="margin-top: 6px; color: #8b4e4e; font-size: 14px;">
                    Click <b>+ Add Transaction</b> above to record your first income or expense.
                </p>
              `
            : `
                <i class="fa-solid fa-filter-circle-xmark" style="font-size: 32px; color: #8b4e4e; margin-bottom: 10px; display: block;"></i>
                <strong style="font-size: 16px;">No matching transactions</strong>
                <p style="margin-top: 6px; color: #8b4e4e; font-size: 14px;">
                    Try changing or clearing your filters above.
                </p>
              `;

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" style="padding: 40px 20px; text-align: center; color: #681d1d;">
                    ${message}
                </td>
            </tr>
        `;
        return;
    }

    let tableHTML='';
    const sortedTransactions = [...transactionsToRender]; //creating a exact copy of transactions. btw: const sortedTransactions =transactions; is wrong, bcz it dont make a copy, it just points to that same array.
    sortedTransactions.sort((a, b) => { //sorting bassed on dates, descending order of dates... and if dates are same, then for tiebreaker, sorting as descending order of created at value.

        const dateDifference =
            dayjs(b.date).valueOf() - dayjs(a.date).valueOf();

        if (dateDifference !== 0) {
            return dateDifference;
        }

        return dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf();

    });

    sortedTransactions.forEach((transaction)=>{
        let sign='+';
        if(transaction.type==='Income'){
            sign='+';
        }else{
            sign='-';
        }
        const icon = categoryIcons[transaction.category];
        const iconColor=categoryColors[transaction.category];
        tableHTML+=`
        <tr>
              <td>${dayjs(transaction.date).format('MMM D, YYYY')}</td>
              <td>${transaction.description}</td>
              <td><div class="transaction-category-td-div"><i class="fa-solid ${icon}" style="color: ${iconColor};"> </i>${transaction.category}</div></td>
              <td class="td-${transaction.type.toLowerCase()}">${transaction.type}</td>
              <td class="td-transaction-amount td-${transaction.type.toLowerCase()}">${sign}$${formatCurrency(transaction.amountCents)}</td>
              <td>
              <div class="action-buttons">
              <button class="edit-button js-edit-button" data-id="${transaction.id}">
                <img class="edit-button-icon" src="icons/edit-black-pencil-28048.svg" alt="edit icon"/>
                <span class="tooltip">Edit</span>
              </button>

              <button class="delete-button js-delete-button" data-id="${transaction.id}">
                <img class="delete-button-icon" src="icons/delete-10408.svg" alt="delete icon"/>
                <span class="tooltip">Delete</span>
              </button>
              </div>
              </td>
        </tr>
        `;

    });
    document.querySelector('.js-transaction-table-body')
    .innerHTML=tableHTML;

    //adding eventlisteners to delete buttons every time we render 
    document.querySelectorAll('.js-delete-button')
        .forEach((button)=>{
            button.addEventListener('click', async ()=>{ // async so we can wait for Supabase delete
                if (confirm('Are you sure you want to delete this transaction permanently?') === false) {
                    return;
                }
                const index = transactions.findIndex((transaction) => {
                    return transaction.id === button.dataset.id;
                });
                /*
                //the above code works same as this for loop:-
                let index = -1;

                for (let i = 0; i < transactions.length; i++) {

                    if (transactions[i].id === button.dataset.id) {
                        index = i;
                        break;
                    }

                }
                */
                await removeFromTransactions(index);
                renderTableHTML(transactions);
            });
        });



     //adding eventlisteners to edit buttons every time we render 
    document.querySelectorAll('.js-edit-button')
        .forEach((button)=>{
            button.addEventListener('click', ()=>{

                const index = transactions.findIndex((transaction) => {
                    return transaction.id === button.dataset.id;
                });

                editingIndex = index;
                loadTransactionForEditing(editingIndex);
            });
        });
            
}

setupExportButton();



function resetTransactionForm() {
    document.querySelector('.js-date-input').value = '';
    document.querySelector('.js-description-input').value = '';
    document.querySelector('.js-category-input').selectedIndex = 0;
    document.querySelector('.js-type-input').selectedIndex = 0;
    document.querySelector('.js-amount-input').value = '';
}


const addTransactionButton = document.querySelector('.js-add-transaction-button');
const transactionForm = document.querySelector('.js-transaction-form');

addTransactionButton.addEventListener('click', () => {
    
    if (transactionForm.classList.contains('show-form')) {
    addTransactionButton.innerHTML = '+ Add Transaction';
    addTransactionButton.classList.remove('close-transaction');
    transactionForm.classList.remove('show-form');

    editingIndex = null;

    document.querySelector('.js-save-transaction-button')
    .innerHTML = 'Save Transaction';
    resetTransactionForm();


    } else {
        addTransactionButton.innerHTML = '- Close Transaction';
        addTransactionButton.classList.add('close-transaction');
        transactionForm.classList.add('show-form');
    }
});

//when save transaction is clicked
document.querySelector('.js-save-transaction-button').addEventListener('click', async ()=>{ // async for Supabase insert/update

    const selectedDate =document.querySelector('.js-date-input').value;
    const date = selectedDate || dayjs().format('YYYY-MM-DD');
    const description = document.querySelector('.js-description-input').value;
    const category = document.querySelector('.js-category-input').value;
    const type = document.querySelector('.js-type-input').value;

    const amountInput = document.querySelector('.js-amount-input').value;
  
    //if category is blank, then it will do nothing
    if (category === '') {
        alert('Please select a transaction category.');
        return;
    }
    //if type is blank, then it will do nothing
    if (type === '') {
        alert('Please select a transaction type.');
        return;
    }
    //if amount is blank then it will do nothing, not saving data, and not even make the form hidden.
    if (amountInput === '') {
        alert('Please enter an amount.');
        return;
    }
    //if amount is less than 0, it will do nothing, not saving data, and not even make the form hidden.
    if (amountInput<0) {
        alert('Please enter an amount greater than 0.');
        return;
    }
     const amountCents = Math.round(Number(amountInput) * 100);
    const transObj={
        date: date,
        description: description,
        category: category,
        type: type,
        amountCents: amountCents
    };

    if(editingIndex===null){
        await addToTransactions(transObj);
    }else{
        await updateTransaction(editingIndex, transObj);

        editingIndex=null;

        document.querySelector('.js-save-transaction-button').innerHTML = 'Save Transaction';
    }
   
    // console.log(transObj);
    // addToTransactions(transObj);

    // console.log('break');
    // console.log(transactions);

    renderTableHTML(transactions);
    resetTransactionForm();

    addTransactionButton.innerHTML = '+ Add Transaction';
    addTransactionButton.classList.remove('close-transaction');
    transactionForm.classList.remove('show-form');




});
//moved inside render function, so that everytime we render, the eventlistener adds to delete buttons
// document.querySelectorAll('.js-delete-button')
// .forEach((button)=>{
//     button.addEventListener('click', ()=>{
//         removeFromTransactions(button.dataset.index);
//         renderTableHTML(transactions);
//     });
// });

//filters:-

const typeFilter = document.querySelector('.js-type-filter');
const categoryFilter = document.querySelector('.js-category-filter');
const monthFilter = document.querySelector('.js-month-filter');

function updateTableByFilters(){
    let filteredTransactions=transactions; //we dont need to make a copy, bcz .filter() gives new array and dont modifies the original array

    

    const typeValue=typeFilter.value;
    const categoryValue=categoryFilter.value;
    const monthValue=monthFilter.value;

    filteredTransactions = filteredTransactions.filter((transaction) => {
            return typeValue === '' || transaction.type === typeValue;
    });
    filteredTransactions = filteredTransactions.filter((transaction) => {
            return categoryValue === '' || transaction.category === categoryValue;
    });
    filteredTransactions = filteredTransactions.filter((transaction) => {
            return monthValue===''|| dayjs(transaction.date).month() === Number(monthValue);
    });

    renderTableHTML(filteredTransactions);
}




typeFilter.addEventListener('change', () => {
    updateTableByFilters();
});
categoryFilter.addEventListener('change', () => {
    updateTableByFilters();
});
monthFilter.addEventListener('change', () => {
    updateTableByFilters();
});

// verify session and fetch transactions from Supabase before first render
async function initTransactions() {
    const user = await requireAuth();
    if (!user) return; // redirecting to login.html

    await loadFromStorage();
    renderTableHTML(transactions);
}

initTransactions();