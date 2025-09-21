import { useState } from "react";
import "./App.css";
import AddToDo from "./componenet/AddToDo";
import AppName from "./componenet/appName";
import ToDoItems from "./componenet/ToDoItems";
import WelcomeMessage from "./componenet/WelcomeMessage";
import { TodoItems } from "./store/todo-items";
function App() {
  const[todoItems,setTodoItems] = useState([]);
    const addNewItem = (itemName, itemDueDate) => {
      setTodoItems((currValue) => [
        ...currValue,
        { name: itemName, dueDate: itemDueDate },
      ]);
    };
  const DeleteItem=(todoItemName)=>{ //when item are deleted
    const newTodoItems=todoItems.filter(item=>item.name!==todoItemName)
   setTodoItems(newTodoItems)
  }
  return (
    <TodoItems.Provider value={{
      todoItems:todoItems,
      addNewItem:addNewItem,
      DeleteItem:DeleteItem}}>
      <center className="todo-container">
        <AppName></AppName>
        <AddToDo></AddToDo>
        <WelcomeMessage></WelcomeMessage>
        <ToDoItems></ToDoItems>
      </center>
    </TodoItems.Provider>
  );
};
export default App;
