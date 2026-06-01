import { useState } from "react"

function Count(){
    const [state, setState] = useState(0)
    return <div>
        <p>State {state}</p>
        <button onClick={()=>setState(state=>state+1)}>+1</button>
    </div>
}

export default Count