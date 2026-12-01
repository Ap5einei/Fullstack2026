import { UseSelector,useDispatch, useSelector } from "react-redux";
import type {State} from './reducers/countReducer';

function App(){

  const dispatch = useDispatch();
  const countSelector = (state:State) => {
    console.log("IN count Selector",state);

    return state.count;
  }

const count = useSelector(countSelector);

  return(
    <>
    <h2>Current count:{count}</h2>
    <button onClick={()=> {
      console.log("dispatch increment");
        dispatch({
          type:"INCREMENT"
        })
      )}>Increment<button>
      <button onClick={() =>{
        console.log("dispatch decrement")
        dispatch({
          type:"DECREMENT"
        })
      }}>Decrement</button>
    </>
  )
}