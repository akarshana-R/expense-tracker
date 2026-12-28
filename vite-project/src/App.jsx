import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Cards from './components/Cards';
import Navbar from './components/Navbar';
import InputForm from './components/inputForm';
import List from './components/List';

function App() {
    const [expenses, setExpenses] = useState([]);
    useEffect(() => {
    fetch('http://127.0.0.1:8000/api/expenses/')
        .then(response => response.json())
        .then(data => setExpenses(data))
        .catch(error => console.log(error));
    }, []);

    async function addExpense(newExpense) {
    const response = await fetch('http://127.0.0.1:8000/api/expenses/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newExpense)
    });

    const data = await response.json();

    if (response.ok) {
        setExpenses([...expenses, data]);
    } else {
        console.log(data);
    }
    }

    async function deleteExpense(id) {
    const response = await fetch(
        `http://127.0.0.1:8000/api/expenses/${id}/`,
        {
            method: 'DELETE'
        }
    );

    if (response.ok) {
        setExpenses(expenses.filter(expense => expense.id !== id));
    }
    }
    const totalExpenses = expenses.reduce(
        (total, expense) => total + Number(expense.amount),
        0
    );

    async function editExpense(id, updatedExpense) {
    const response = await fetch(
        `http://127.0.0.1:8000/api/expenses/${id}/`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedExpense)
        }
    );

    const data = await response.json();

    if (response.ok) {
        setExpenses(
            expenses.map(expense =>
                expense.id === id ? data : expense
            )
        );
    } else {
        console.log(data);
    }
    }

    return (
        <BrowserRouter>
            <Navbar />

            <Routes>
                {/* Dashboard */}
                <Route path="/" element={
                    <>
                        <div className="cards">
                            {expenses.map((card, index) => (
                                <Cards
                                    key={index}
                                    title={card.title}
                                    amount={card.amount}
                                    date={card.date}
                                />
                            ))}
                        </div>

                        <div className="total-expenses">
                            <h2>Total Expenses</h2>
                            <h1>₹{totalExpenses}</h1>
                        </div>
                    </>
                } />

                {/* Add Expense Page */}
                <Route path="/add" element={
                    <div className="b">
                        <InputForm onAddExpense={addExpense} />
                    </div>
                } />

                {/* Expense List Page */}
                <Route path="/expenses" element={
                    <List
                        expenses={expenses}
                        onDeleteExpense={deleteExpense}
                        onEditExpense={editExpense}
                    />
                } />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
