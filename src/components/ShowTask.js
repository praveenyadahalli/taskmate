export default function ShowTask({taskList,setTaskList,task,setTask}) {

    const handleEdit=(id)=>{
        const item=taskList.find(todo=>todo.id===id);
        setTask(item);
    }

    const handleDelete=(id)=>{
        const updatedList = taskList.filter(todo=>todo.id!==id);
        setTaskList(updatedList);    
    }
    return (
        <section className="showTask">
            <div className="head">
                <div>
                    <span className="title">Todo</span>
                    <span className="count">{taskList.length}</span>
                </div>
                <button onClick={()=>setTaskList([])} className="clearAll" >Clear All</button>
            </div>
            <ul>
                {taskList.map((element)=>
                <li key={element.id}>
                    <p>
                        <span className="name">{element.name}</span>
                        <span className="time">{element.time}</span>
                    </p>
                    <i onClick={()=>handleEdit(element.id)} className="bi bi-pencil-square"></i>
                    <i onClick={()=>handleDelete(element.id)} className="bi bi-trash"></i>
                </li>
                )}
                
            </ul>
        </section>
    )
}
