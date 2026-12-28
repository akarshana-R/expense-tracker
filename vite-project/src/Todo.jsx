 import React ,{useState} from "react"
 function Todo(){
   const[tasks, Settask] =useState([]);
   const[newtask, Setnew]= useState(" ");
   const handliinput=(event)=>{
          Setnew(event.target.value);
   }
   const add=()=>{
          if(newtask.trim() !== " "){
            Settask(t=>[...t,newtask]);
            Setnew(" ");
          }
   }
   const deletetask =(index)=>{
         Settask(tasks.filter((_,i)=>i !== index));
   }
   const moveup =(index)=>{
      if (index > 0) {
            const updated = [...tasks];
            [updated[index], updated[index - 1]] =
            [updated[index - 1], updated[index]];
            Settask(updated);
        }

   }
   const movedown =(index)=>{
     if (index < tasks.length - 1) {
            const updated = [...tasks];
            [updated[index], updated[index + 1]] =
            [updated[index + 1], updated[index]];
            Settask(updated);
        }

   }
   
return (
    <div className="Todo">
        <h1>To Do List</h1>

        <div>
            <input
                type="text"
                placeholder="Enter a task..."
                onChange={handliinput}
                value={newtask}
            />

            <button onClick={add}>Add task</button>
        </div>

        <ol>
            {tasks.map((task, index) => (
                <li key={index}>
                    {task}

                    <button onClick={() => deletetask(index)}>
                        Delete
                    </button>

                    <button onClick={() => moveup(index)}>
                        ☝️
                    </button>

                    <button onClick={() => movedown(index)}>
                        👇
                    </button>
                </li>
            ))}
        </ol>
    </div>
);}
export default Todo