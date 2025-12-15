import React, { useState } from 'react';

export function AdvancedCounter() {
    const [count, setCount] = useState<number>(0);
    const [history, setHistory] = useState<string[]>([]);

    const countUp = () => {
        setCount(prevCount => prevCount + 1);
        setHistory(prevHistory => [...prevHistory, '+1']);
    };
    const countDown = () => {
        setCount(prevCount => prevCount - 1);
        setHistory(prevHistory => [...prevHistory, '-1']);
    };
    
    return (
        <div>
            <h1>Task Counter: {count}</h1>
             <button className='count-button' onClick={countDown}>Count It Down (-1)</button>
            <button className='count-button'onClick={countUp}>Count It Up (+1)</button>
            <button className='count-button' onClick={() => setCount(0)}>Reset</button>
            <div>
            <p className='step-value'>Step Value: 1</p>
            </div>
        </div>
    );
}
export default AdvancedCounter;

