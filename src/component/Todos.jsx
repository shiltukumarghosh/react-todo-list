const Todos = (props) => {

    const handleDelete = (id) => {
        const updatedTodos = props.todosData.filter((todo) => todo.id !== id);
        props.setTodos(updatedTodos);
    }

    return (
        <>
            <div className='todo-list'>
                <h1>Todo List</h1>
                <ul>
                    {props.todosData.map((todo) => (
                        <li key={todo.id}>
                            <h2>{todo.title}</h2>
                            <p>{todo.description}</p>

                             <button type="button" className="btn btn-danger" onClick={() => handleDelete(todo.id)}>
                                Delete
                             </button>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    )
}

export default Todos
