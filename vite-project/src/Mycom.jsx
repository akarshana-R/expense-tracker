import React , {useState} from "react";
function Mycom(){
    const [name, setName] = useState("hello ");
    const updateName =(event) => {
       setName(event.target.value);
    }
    return(<div>
        <input value={name} onChange={updateName}/>
        <p className="one">Name: {name}</p>
        
    </div>)
}
export default Mycom