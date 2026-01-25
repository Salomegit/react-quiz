import { useReducer, useState } from "react";

function DateCounter() {

  function reducer(state: State, action: Action) {
    console.log("reducer", state, action);
    const { type } = action;
    switch (type) {
      case 'inc':
        const newCount = state.count + 1;
        const hasError = newCount > 5;
        return {
          ...state, count: hasError ? state.count : newCount,
          error: hasError ? "Count cannot be more than 5" : null
        }

      case 'dec':
        const newCountDec = state.count - 1;
        const hasErrorDec = newCountDec < 0;

        return {
          ...state, count: hasErrorDec ? state.count : newCountDec,
          error: hasErrorDec ? "Count cannot be less than 0" : null
        }
      //;

      default:
        return state;
    }




  }

  interface State {
    count: number;
    error: string | null
  }

  interface Action {
    type: 'inc' | 'dec';

  }



  const [state, dispatch] = useReducer(reducer, { count: 0, error: null })


  return (
    <div className="counter">
      <h1>Count: {state.count} </h1>
      {state.error && <h3 style={{ color: 'red' }}>{state.error}</h3>}
      <button onClick={() => dispatch({ type: 'inc' })}>Increment</button>
      <button onClick={() => dispatch({ type: 'dec' })}>Decrement</button>
    </div>
  );
}
export default DateCounter;