import { useState,useEffect } from 'react'
import axios from 'axios';
function useTodos(initialCount) {
const [todos,setTodos]=useState([]);
const [loading,setLoading]=useState(true);
useEffect(() => {
    axios.get("http://localhost:3500/todos")
      .then(res => {
        console.log(res.data); 
        setTodos(res.data.todos);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
        console.error("Error fetching your data");
      });
  }, []);
return {todos,loading};
}
function App() {
const {todos,loading}=useTodos(10);
  return (
    <div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ol>
          {todos.map((todo) => (
            <li key={todo.id}>{todo.todo}</li>
          ))}
        </ol>
      )}
    </div>
  );
}
export default App
