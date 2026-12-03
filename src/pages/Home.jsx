import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addFriends,
  increaseCount,
  increaseCountBy,
  reduceCount,
  setHomeFriend,
  setHomeNumber,
} from '../redux/appSlice'

const Home = () => {
  const number = useSelector((state) => state.ui.home.number)
  const friend = useSelector((state) => state.ui.home.friend)
  const count = useSelector(state=>state.count);
  const dispatch=useDispatch() 
  return (
    <>
   <div>
    <input type="number" placeholder='Increase number' value={number} onChange={(e)=>dispatch(setHomeNumber(e.target.value))}/>
    <input type="text" placeholder='view friend' value={friend} onChange={(e)=>dispatch(setHomeFriend(e.target.value))}/>
    <h1>{count}</h1>
    Home my home,when shall i see my home 
    <div>
      <button className='btn btn-dark' onClick={()=>dispatch(increaseCount())}>+</button>
      <button className='btn btn-dark' onClick={()=>dispatch(reduceCount())}>-</button>
       <button className='btn btn-dark' onClick={()=>dispatch(increaseCountBy(Number(number)))}>{number}</button>
        <button className='btn btn-dark' onClick={()=>dispatch(addFriends(friend))}>+</button>
    </div>
   </div>
    </>
  )
}

export default Home