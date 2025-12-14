import { useState,useRef,  useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
const [time, setTime] = useState(1500)
const [isActive, setIsActive] = useState(false);
const [mode, setMode] = useState('study');

const interval = useRef(null)


const start = ()=>{

  if(isActive) return;
  setIsActive(true)
   interval.current = setInterval(()=>{
    setTime(prev => {
      if(prev === 0 ){
        if(mode === 'study'){
          setMode('break')
         return 300
        }else{
          setMode('study')
          return 1500
        }
      }
      return prev-1
    })
    }
  ,1000)
}

const pause =()=>{
  setIsActive(false)
  clearInterval(interval.current)
  
}

const reset =()=>{
  clearInterval(interval.current);
  setIsActive(false)
  setTime(1500)
  setMode('study')
}

function skip (){
  setTime(prev => prev-15)
}

const minutes = Math.floor(time/60)
const seconds =  time % 60;
 

useEffect(()=>{
  if(mode === 'study'){
    document.body.style.background ='lightgreen'
  }else if(mode === 'break'){
    document.body.style.background = 'red'
  }
},[mode])

  return (
    <>
     <div>
<h1 style={{color: 'black', marginBottom: '3rem'}}>Study Timer</h1>
<h2>{mode.toUpperCase()}</h2>

<h1>
{minutes}:{seconds < 10 ? `0${seconds}` : seconds}
</h1>

<button onClick={start} className='btn'>Start</button>
<button onClick={pause} className='btn'>Pause</button>

<button onClick={reset} className='btn'>Reset</button>
<button onClick={skip} className='btn'>Skip 15 sec</button>

     </div>
    </>
  )
}

export default App
