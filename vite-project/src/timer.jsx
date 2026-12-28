 import React, {useState,useEffect,useRef} from 'react'
 function Timer(){
    const[isRunning , SetisRunning] = useState(false);
    const[elapsedtime,Setelapsedtime] = useState(0);
    const interval =useRef(null);
    const start = useRef(0);
    useEffect(()=>{
      if(isRunning){
         interval.current= setInterval(()=>{
            Setelapsedtime(Date.now() -start.current)
          },10);
      }
      return ()=>{
         clearInterval(interval.current);
      }
    },[isRunning]);
    function starttime(){
       SetisRunning(true);
       start.current = Date.now()-elapsedtime

    }
    function reset(){
       SetisRunning(false);
       Setelapsedtime(0);
       start.current = 0;
    }
    function stop(){
        SetisRunning(false);

    }
    function formattime(){
      let h = Math.floor(elapsedtime/(1000*60*60));
      let m = Math.floor(elapsedtime/(1000*60)%60);
     let s = Math.floor((elapsedtime / 1000) % 60);
     let ms = Math.floor((elapsedtime % 1000) / 10);
         
      h = String(h).padStart(2,"0");
      m = String(m).padStart(2,"0");
      s = String(s).padStart(2, "0");
      ms = String(ms).padStart(2, "0");


      return `${h}:${m}:${s}:${ms}`;
    }
    return(<>
      <h1>Timer
   
      </h1>
        <div className='stopwatch'>
        <div className='display' >
              {formattime()}
        </div>
        <div className='controls'>
        <button  onClick={starttime}>Start</button>
        <button  onClick={stop}>Stop</button>
        <button onClick={reset}>Reset</button>
</div>
    </div>
    </>
    );
    }
 export default Timer