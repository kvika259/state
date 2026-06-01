import { useState } from "react";

function TasksList(){

    const [tasks, setTasks] = useState(["Купить хлеб", "Погулять с собакой"]);

    return <div>
        <h3>Список задач</h3>
        <ul>{tasks.map(i=><li>{i}</li>)}</ul>
        <button onClick={()=>setTasks(tasks=>[...tasks, 'Новая задача'])}>Добавить задачу</button>
        <button onClick={()=>setTasks(tasks=>tasks.filter((item,index)=>index !==tasks.length-1))}>Удалить последнюю задачу</button>
        
    </div>
}

export default TasksList