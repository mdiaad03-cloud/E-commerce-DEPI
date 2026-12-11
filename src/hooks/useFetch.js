import { useEffect,useState } from "react";

// fetcher must be stable: module function or useCallback
function useFetch(fetcher){
    const [attempt,setAttempt]=useState(0);
    const [result,setResult]=useState({fetcher:null,attempt:0,data:null,error:null});
    useEffect(()=>{
        const controller=new AbortController();
        fetcher(controller.signal)
            .then((data)=>{
                if(!controller.signal.aborted){
                    setResult({fetcher,attempt,data,error:null});
                }
            })
            .catch((error)=>{
                if(!controller.signal.aborted){
                    setResult({fetcher,attempt,data:null,error});
                }
            });
        return ()=>controller.abort();
    },[fetcher,attempt]);
    const loading=result.fetcher!==fetcher||result.attempt!==attempt;
    const retry=()=>setAttempt((value)=>value+1);
    return {data:loading?null:result.data,error:loading?null:result.error,loading,retry};
}

export default useFetch;
