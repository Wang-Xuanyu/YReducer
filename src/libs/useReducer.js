import { useState } from 'react'
export default function useReducer(reducer,init) {
  const [state,setState] = useState(init)
  function dispatch(state,action) {
    setState(reducer(state,action))
  }

  return [state,dispatch];
}
