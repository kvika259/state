import React from "react"
import './App.css'
import Count from "./components/task1/Count"
import HiddenText from "./components/task1/HiddenText"
import InputText from "./components/task1/InputText"
import ColorButton from "./components/task1/ColorButton"
import ParentComponent from "./components/task2/ParentComponent"
import UserProfile from "./components/task3/UserProfile"
import TasksList from "./components/task3/TasksList"
import OrderGoods from "./components/task3/OrderGoods"



function App() {
  return <div>

    <h2>Первое задание по State</h2>
    <Count/>
    <HiddenText/>
    <InputText/>
    <ColorButton/>
    <br />


    <h2>Второе задание по State</h2>
    <ParentComponent/>
    <br />


    <h2>Третье задание по State</h2>
    <UserProfile/>
    <TasksList/>
    <OrderGoods/>
    
  </div>
}

export default App
