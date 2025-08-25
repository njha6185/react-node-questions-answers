import { useCallback, useState,useRef } from 'react'
import './App.css'
import debouncing from './node-utility-functions/debounce'
import throttling from './node-utility-functions/throttle'
import Job_Schedular from './node-utility-functions/job_schedular'

function App() {
  const [data, setData]=useState('')
  const [debounce, setDebounce] = useState('')
  const [throttle, setThrottle]=useState('')
  const [schedular,setSchedular] = useState('Schedular not started, Start it by clicking on start')
  const [start, setStart]=useState(false)
  const [isPaused, setIspaused]=useState(false)
  const schedularService= useRef(new Job_Schedular());

  const debounceUpdate = useCallback(
    debouncing((value)=>{
      setDebounce(value)
    },500)
    ,[])

  const throttlingUpdate = useCallback(
    throttling((value)=>{
      setThrottle(value)
      console.log(value)
    },500)
    ,[])

  const handleChange=(e)=>{
    const t=e.target.value
    setData(t)
    debounceUpdate(t)
    throttlingUpdate(t)
  }

  const handleSchedular=function(){
    let text=''
    if(start){
      text=schedularService.current.stop()
      setIspaused(false)
    }else{
      text=schedularService.current.start(500)
    }
    setSchedular(text)
    setStart(!start)
  }

  const handlePauseResume=function(){
    let text=isPaused?schedularService.current.resume():schedularService.current.pause()
    setSchedular(text)
    setIspaused(!isPaused)
  }

  return (
    <>
      <div>
        <input value={data} onChange={handleChange}></input>
        <button>submit</button>
        <p>Text: {data}</p>
        <p> Deboucing: {debounce} </p>
        <p>Throttle: {throttle}</p>
      </div>
      <div style={{gap:'5px'}}>
        <h1>Schedular</h1>
        <button style={{backgroundColor:'#ff9f9f' }} onClick={handleSchedular}>{start?'Stop':'Start'}</button>
        <button style={{backgroundColor:'#9f9fff' }} onClick={handlePauseResume}>{isPaused?'resume':'pause'}</button>
        <div>
          <p>{schedular}</p>
        </div>
      </div>
    </>
  )
}

export default App
