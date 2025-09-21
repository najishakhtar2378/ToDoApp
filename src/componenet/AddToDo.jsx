import { useContext, useState } from "react";

import { BiMessageAdd } from "react-icons/bi";
import { TodoItems } from "../store/todo-items";
function AddToDo(){
  const {addNewItem}=useContext(TodoItems);
  const[todoName,setTodoName]=useState();
  const[dueDate,setDueDate]=useState();
  const handleNameChange=(event)=>{
    setTodoName(event.target.value)
  };
  const handleDateChange = (event) => {
    setDueDate(event.target.value)
  };
  const handleAddButtonClicked=()=>{
    addNewItem(todoName,dueDate);
    setDueDate("");
    setTodoName("");
  };
  return (
    <div className="container">
      <form className="row kg-row">
        <div className="col-6">
          <input
            type="text"
            // ref={todoNameElement}
            placeholder="Enter todo here"
            value={todoName}
            onChange={handleNameChange}
          />
        </div>
        <div className="col-4">
          <input
            type="date"
            // ref={dueDateElement}
            value={dueDate}
             onChange={handleDateChange}
          />
        </div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-success kg-button"
            onClick={handleAddButtonClicked}
          >
            <BiMessageAdd />
          </button>
        </div>
      </form>
    </div>
  );
}
export default AddToDo;