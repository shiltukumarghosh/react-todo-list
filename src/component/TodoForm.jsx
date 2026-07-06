import React from 'react'

const TodoForm = ({ addTodo }) => {

    const [title, setTitle] = React.useState('');
    const [description, setDescription] = React.useState('');


    const handalTitle = (e) => {
        // console.log(e.target.value);
        setTitle(e.target.value);
    }

    const handalDescription = (e) => {
        // console.log(e.target.value);
        setDescription(e.target.value);
    }


    const handalSubmit = (e) => {
        e.preventDefault();
        if (!title.trim() || !description.trim()) {
            return;
        }

        addTodo(title, description);
        setTitle('');
        setDescription('');
    }

  return (
    <>
        <div className='todo-form'>
            <h1>Add Todo</h1>
            <form onSubmit={handalSubmit}>
                <input type="text" placeholder='Title' value={title} onChange={handalTitle} />
                <textarea placeholder='Description' value={description} onChange={handalDescription}></textarea>
                <button type='submit'>Add Todo</button>
            </form>
        </div>
    </>
  )
}

export default TodoForm
