
import DateCounter from './dateCount'
import './App.css'
import "./redux"

import store from './redux'


store.dispatch({type:"account/deposit",payload:1000})

console.log(store.getState());
function App() {

  return (
    <>
      <div><DateCounter /></div>
    </>
  )
}

export default App
