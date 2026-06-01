import { useState } from "react";

function UserProfile(){
    const [user, setUser] = useState({name: "Иван", age: 25, isActive: true});
    console.log(user.isActive)

    return <div>
        <h3>Профиль пользователя</h3>
        <p>Имя: {user.name} Возраст: {user.age} Активность: {user.isActive? 'Активен':'Не активен'}</p>
        <button onClick={()=>setUser(user=>({...user, name: 'Неопознанная коала'}))}>Сменить имя</button>
        <button onClick={()=>setUser(user=>({...user, age: user.age+1}))}>Увеличить возраст</button>
        <button onClick={()=>setUser(user=>({...user, isActive: !user.isActive}))}>Переключить активность</button>
    </div>
}

export default UserProfile