import { useState } from "react";

function OrderGoods(){
    const [cart, setCart] = useState([
        { id: 1, title: "Футболка", count: 1 },
        { id: 2, title: "Кепка", count: 2 },
        { id: 3, title: "Носки", count: 5 }]);


    const handlePlus =(id) =>{
        setCart(cart=>cart.map(i=> {
            if(i.id==id){return {...i, count: i.count +1}}
            return i
        }))
    }

    const handleDelete =(id) =>{
        setCart(cart=>cart.map(i=> {
            if(i.id==id){return {...i, count: 0}}
            return i
        }))
    }


    return <div>
        <h3>Корзина товаров</h3>
        <p hidden={cart.length != 0}>В корзине нет товаров</p>
        <ul>{cart.map(item=><li key={item.id}>{item.title} (Кол-во:{item.count}) 
            <button onClick={()=>handlePlus(item.id)}>+1</button>
            <button onClick={()=>handleDelete(item.id)}>Удалить</button>
            </li>)}</ul>
        
        
        <button onClick={()=>setCart([])}>Очистить корзину</button>
    </div>
}

export default OrderGoods