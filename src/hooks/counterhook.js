import { useState } from "react";

export function useCounter(){
    var [count,setCount]=useState(0);
    function inc(){
        setCount(count+1)
    }
    function dec(){
        setCount(count-1)
    }
    return [count,inc,dec]
}