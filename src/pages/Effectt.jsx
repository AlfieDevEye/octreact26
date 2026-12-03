import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setEffecttName, setEffecttNumber } from '../redux/appSlice'

const Effectt = () => {
    const number = useSelector((state) => state.ui.effectt.number)
    const name = useSelector((state) => state.ui.effectt.name)
    const dispatch = useDispatch()
    useEffect(() => {
     console.log('use effect is running');
    },[number, name])
  return (
    <div>
        <button className='btn btn-danger' onClick={()=>dispatch(setEffecttNumber(number+1))}><h1>{number}</h1></button>
        
        <button className='btn btn-primary' onClick={()=>dispatch(setEffecttName("peter"))}>{name}</button> 
    </div>
  )
}

export default Effectt 