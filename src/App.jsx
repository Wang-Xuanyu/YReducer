import useReducer from './libs/useReducer'
import reducer from './libs/reducer'

function App() {
  const [count,dispatch] = useReducer(reducer,0)
  return (
    <div className='text-2xl fixed inset-0 flex place-items-center place-content-center flex-col'>
      <div className='text-4xl'>{count}</div>
      <div className='space-x-10 fixed bottom-30'>
        <button onClick={()=>{
          dispatch(count,{type:'add_1'})
        }}>add 1</button>

        <button onClick={()=>{
          dispatch(count,{type:'add_2'})
        }}>add 2</button>

        <button onClick={()=>{
          dispatch(count,{type:'minus_1'})
        }}>minus 1</button>

        <button onClick={()=>{
          dispatch(count,{type:'minus_2'})
        }}>minus 2</button>

        <button onClick={()=>{
          dispatch(count,{type:'add_any',payload:97})
        }}>add any</button>

        <button onClick={()=>{
          dispatch(count,{type:'minus_any',payload:7})
        }}>minus any</button>
      </div>
    </div>
  );
}

export default App
