import { useState } from "react"
import ChildComponent from "./ChildComponent"
import SiblingComponent from "./SiblingComponent"



function ParentComponent(){
    const [counter, setCounter]=useState(0)
    const handleDecrease = () =>{
        counter && setCounter(counter => counter-1)
    }
    const handleRandom = ()=> {
        setCounter(Math.floor(1 + Math.random() * 10))
    }

    return <div>
        <p>Текущий счёт {counter}</p>
        <button onClick={()=>setCounter(counter => counter+1)}>Увеличить</button>
        <button onClick={()=>setCounter(0)}>Сбросить</button>
        <button onClick={()=>handleRandom()}>Случайное значение</button>
        <button onClick={()=>handleDecrease()}>Уменьшить</button>


        <ChildComponent name = {'Вика'} counter={counter}/>
        <SiblingComponent/>
    </div>

    
}

export default ParentComponent