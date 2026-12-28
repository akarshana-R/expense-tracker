function Cards(props){

    return(
        
        <div className="card" key={props.index}>
            <h1>Expense: {props.title}</h1>
            <h2>Amount:₹{props.amount}</h2>
            <h6>On:{props.date}</h6>
        </div>
        
    );

}
export default Cards;