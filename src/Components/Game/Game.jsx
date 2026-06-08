import React, { useRef, useState } from 'react'
import './Game.css'
import circle from '../../assets/circle.png'
import cross from '../../assets/cross.png'

 let data=["","","","","","","","",""];
function Game() {

 
  const[count,setCount]=useState(0)
  const [lock,setLock]=useState(false)
  let title_ref=useRef(null)

  const toggle=(e,num)=>
  {
    console.log(lock);
    if(lock){
      alert("Game is over, Please reset the game")
      return 0;
    }
     if(count%2===0)
    {
      e.target.innerHTML=`<img src=${cross}>`
      data[num]='x'
      setCount(count+1)
    }
    else{
      e.target.innerHTML=`<img src=${circle}>`
      data[num]='o'
      setCount(count+1)
    }
    checkWin()
  }

  const won=(winner)=>{
    setLock(true)
    if (winner==="x")
    {
      title_ref.current.innerHTML=`Congratulations! <img src=${cross}> has won`
    }
    else 
    {
      title_ref.current.innerHTML=`Congratulations! <img src=${circle}> has won`
    }

  }

  const checkWin=()=>
  {

    
    for(let i=0; i<9; i+=3)
  {
      if(data[i]===data[i+1] && data[i+1]===data[i+2] && data[i+2]!=="")
    {
        won(data[i+2])
    }
  }

  for(let j=0; j<3; j++)
  {
      if(data[j]===data[j+3] && data[j+3]===data[j+6] && data[j+6]!=="")
    {
       won(data[j+6])
    }
  }
  if(data[0]===data[4] && data[4]===data[8] && data[8]!=="")
  {
      won(data[8])
  }
  if(data[2]===data[4] && data[4]===data[6] && data[6]!=="")
  {
      won(data[6])

  }
}


  return (
    <div className='container'>
      <h1 className='title' ref={title_ref}>Tic Tac Toe Game In <span>React</span> </h1>
      <div className="board">
        <div className="row1">
          <div className="boxes" onClick={(e,num)=>{toggle(e,0)}} ></div>
          <div className="boxes" onClick={(e,num)=>{toggle(e,1)}}></div>
          <div className="boxes" onClick={(e,num)=>{toggle(e,2)}}></div>
        </div>
        <div className="row2">
          <div className="boxes" onClick={(e,num)=>{toggle(e,3)}}></div>
          <div className="boxes" onClick={(e,num)=>{toggle(e,4)}}></div>
          <div className="boxes" onClick={(e,num)=>{toggle(e,5)}}></div>
        </div>
        <div className="row3">
          <div className="boxes" onClick={(e,num)=>{toggle(e,6)}}></div>
          <div className="boxes" onClick={(e,num)=>{toggle(e,7)}}></div>
          <div className="boxes" onClick={(e,num)=>{toggle(e,8)}}></div>
        </div>
      </div>
      <button className='reset' onClick={()=>{window.location.reload()}}>Reset</button>

    </div>
  )
}

export default Game