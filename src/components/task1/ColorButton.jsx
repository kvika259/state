import { useState } from "react"

function ColorButton(){
    const [color, setColor] = useState('red')

    return <div>
        <p style={{color: color}}>Покрась меня в другой цвет</p>
        <button onClick={()=>setColor(color=>color=='red'?'blue':'red')}>Покрасить</button>
    </div>
}

export default ColorButton