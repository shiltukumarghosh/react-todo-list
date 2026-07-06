import {useState} from 'react'

import Todos from './Todos';
import TodoForm from './TodoForm';

const dummyData = [
  {
    id: 1,
    title: 'Task 1',
    description: 'This is the first task',
    },
    {
    id: 2,
    title: 'Task 2',
    description: 'This is the second task',
    }
];


const Home = () => {

    const [todos, setTodos] = useState(dummyData);

    const addTodo = (title, description) => {
        const newTodo = {
            id: todos.length + 1,
            title: title,
            description: description,
        };
        setTodos([...todos, newTodo]);
    }   

  return (
    <>
       <TodoForm addTodo={addTodo} />
       <Todos todosData={todos} setTodos={setTodos} />
    </>
  )
}

export default Home
