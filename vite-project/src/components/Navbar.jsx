
import { Link } from 'react-router-dom';

function Navbar() {
    return (
        <nav>
            <h2>Expense Tracker</h2>
          <div>
            <Link className='a' to="/">Home</Link>
            <Link className='a'  to="/add">Add Expense</Link>
            <Link  className='a'  to="/expenses">My Expenses</Link>
            </div>
        </nav>
    );
}

export default Navbar;
