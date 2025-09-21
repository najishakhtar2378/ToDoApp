
import { useContext } from "react";
import { TodoItems } from "../store/todo-items";
import styles from "./WelcomeMessage.module.css";
const WelcomeMessage=()=>{
  const {todoItems} = useContext(TodoItems);
  return( 
 todoItems.length==0&&<p className={styles.welcome}>Enjoy your day</p>
  )
};
export default WelcomeMessage;