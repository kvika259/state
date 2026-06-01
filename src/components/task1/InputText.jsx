import { useState } from "react"

function InputText(){
    const [text, setText] = useState('')
    return <div>
        <input type="text" value={text} onChange={(e)=>setText(text=>e.target.value)}/>
        <p>Введённый текст: {text}</p>
    </div>
}

export default InputText