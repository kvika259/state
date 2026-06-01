import { useState } from "react"

function HiddenText (){
    const [isHidden,setHidden] = useState(false)
    return <div>
        <p hidden={isHidden}>Бла-бла-бла</p>
        <button onClick={()=>setHidden(isHidden=> !isHidden)}>{isHidden? 'Показать':'Скрыть'}</button>
    </div>
}

export default HiddenText