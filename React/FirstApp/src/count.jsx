import { useState } from "react";

export default function Count(){
    let[Count, SetCount] = useState(0);
    const inc=() => {
        SetCount(Count = Count + 1)
    }
    return(
        <div>
            <h1>The count is {Count}</h1>
            <button onClick={inc}>Increment count</button>
            <button onClick={()=>SetCount(Count = Count-1)}>Decrement Count</button>
            <button onAuxClick={()=>SetCount(0)}>Reset</button>
        </div>
    )
}