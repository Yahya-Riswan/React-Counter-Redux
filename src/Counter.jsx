import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
function Counter() {
    const value = useSelector((state)=>{
        return state.value
    })
    const dispatch = useDispatch();
    return (
        <div className="card">
            <button onClick={() => {
                dispatch({
                    type:"Increment"
                })
            }}>
                +
            </button>
            <h3>count is {value}</h3>
            <button onClick={() => {
                dispatch({
                    type:"Decrement"
                })
            }}>
                -
            </button>
        </div>
    )
}

export default Counter