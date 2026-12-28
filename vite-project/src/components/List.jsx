
import { useState } from "react";

function List(props) {
    // States for editing
    const [editId, setEditId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editAmount, setEditAmount] = useState("");
    const [editCategory, setEditCategory] = useState("Food");
    const [editDate, setEditDate] = useState("");

    // States for filtering
    const [filterCategory, setFilterCategory] = useState("All");
    const [filterDate, setFilterDate] = useState("");

    // Filter expenses by category and date
    const filteredExpenses = props.expenses.filter((expense) => {
            const categoryMatch =
                filterCategory === "All" ||
                (expense.category || "Food") === filterCategory;

            const dateMatch =
                filterDate === "" || expense.date === filterDate;

            return categoryMatch && dateMatch;
        });

    // Start editing
    function handleEdit(id, expense) {
    setEditId(id);
    setEditTitle(expense.title);
    setEditAmount(expense.amount);
    setEditCategory(expense.category || "Food");
    setEditDate(expense.date || "");
}

    // Save updated expense
    function handleSave(id) {
    const updatedExpense = {
        title: editTitle,
        amount: editAmount,
        category: editCategory,
        date: editDate
    };

    props.onEditExpense(id, updatedExpense);
    setEditId(null);
}

    return (
        <>
            <h2>Expense List</h2>

            {/* Category Filter */}
            <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
            >
                <option value="All">All Categories</option>
                <option value="Food">Food</option>
                <option value="Travel">Travel</option>
                <option value="Shopping">Shopping</option>
                <option value="Education">Education</option>
                <option value="Other">Other</option>
            </select>

            {/* Date Filter */}
            <input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
            />

            {/* Clear Filters */}
            <button
                onClick={() => {
                    setFilterCategory("All");
                    setFilterDate("");
                }}
            >
                Clear Filters
            </button>

            {/* Expense Table */}
            <table>
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Amount</th>
                        <th>Category</th>
                        <th>Date</th>
                        <th>Actions</th>
                    </tr>
                </thead>

               
                    <tbody>
                            {filteredExpenses.map((expense) => (
                                <tr key={expense.id}>
                            {/* Title */}
                            <td>
                                {editId === expense.id ? (
                                    <input
                                        value={editTitle}
                                        onChange={(e) =>
                                            setEditTitle(e.target.value)
                                        }
                                    />
                                ) : (
                                    expense.title
                                )}
                            </td>

                            {/* Amount */}
                            <td>
                                {editId === expense.id ? (
                                    <input
                                        type="number"
                                        value={editAmount}
                                        onChange={(e) =>
                                            setEditAmount(e.target.value)
                                        }
                                    />
                                ) : (
                                    `₹${expense.amount}`
                                )}
                            </td>

                            {/* Category */}
                            <td>
                                {editId === expense.id ? (
                                    <select
                                        value={editCategory}
                                        onChange={(e) =>
                                            setEditCategory(e.target.value)
                                        }
                                    >
                                        <option value="Food">Food</option>
                                        <option value="Travel">Travel</option>
                                        <option value="Shopping">Shopping</option>
                                        <option value="Education">Education</option>
                                        <option value="Other">Other</option>
                                    </select>
                                ) : (
                                    expense.category || "Food"
                                )}
                            </td>

                            {/* Date */}
                            <td>
                                {editId === expense.id ? (
                                    <input
                                        type="date"
                                        value={editDate}
                                        onChange={(e) =>
                                            setEditDate(e.target.value)
                                        }
                                    />
                                ) : (
                                    expense.date || "No date"
                                )}
                            </td>

                            {/* Actions */}
                            <td>
                                <button
                                    onClick={() =>
                                        props.onDeleteExpense(expense.id)
                                    }
                                >
                                    Delete
                                </button>

                                {editId === expense.id ? (
                                    <button
                                        onClick={() => handleSave(expense.id)}
                                    >
                                        Save
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => handleEdit(expense.id,expense)}
                                    >
                                        Edit
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {filteredExpenses.length === 0 && (
                <p>No expenses found.</p>
            )}
        </>
    );
}

export default List;
