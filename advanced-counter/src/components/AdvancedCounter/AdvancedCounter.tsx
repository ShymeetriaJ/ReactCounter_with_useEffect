import React, { useState } from 'react';

export function AdvancedCounter() {
    const [count, setCount] = useState<number>(0);

    const countUp = () => {
        setCount(prevCount => prevCount + 1);
    };
    const countDown = () => {
        setCount(prevCount => prevCount - 1);
    };
    
    return (
        <div>
            <h1>Task Counter: {count}</h1>
             <button onClick={countDown}>Count It Down (-1)</button>
            <button onClick={countUp}>Count It Up (+1)</button>
            <button onClick={() => setCount(0)}>Reset</button>
            <p>Step Value: 1</p>
        </div>
    );
}
export default AdvancedCounter;

