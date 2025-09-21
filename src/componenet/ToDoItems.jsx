import { useContext } from "react";
import { TodoItems } from "../store/todo-items";
import ToDoItem from "./ToDoitem";
import styles from './ToDoItems.module.css';
const ToDoItems = ()=>{
  const {todoItems,DeleteItem}=  useContext(TodoItems);
  
  return (
    <div className={styles.itemsContainer}>
      {todoItems.map((item) => (
        <ToDoItem
          key={item.name}
          todoDate={item.dueDate}
          todoName={item.name}
          onDeleteClick={DeleteItem}
        ></ToDoItem>
      ))}
    </div>
  );
}

export default ToDoItems;