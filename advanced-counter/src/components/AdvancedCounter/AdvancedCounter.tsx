import React, { useEffect, useState, useRef } from 'react';

export function AdvancedCounter() {
    const [count, setCount] = useState<number>(() => {
        const savedCount =localStorage.getItem("count");
        return savedCount ? parseInt(savedCount) : 0;
    });

    const [history, setHistory] = useState<string[]>([]);
    const onFirstRender = useRef(true)

    useEffect(() => {
        let isCancelled = false;
        
        if (onFirstRender.current) {
            onFirstRender.current = false;
            return;
        }
        if (!isCancelled) {
            localStorage.setItem("count", count.toString());
            setHistory(prevHistory => [...prevHistory, count.toString()]);
        }
        return () => {
            isCancelled = true;
        };
 }, [count]);
    
    useEffect(() => {
        const operationKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'ArrowUp') {
                countUp()
            }
            if (event.key === 'ArrowDown') {
                countDown()
            }
        }
        window.addEventListener('keydown', operationKeyDown);
        return () => {window.removeEventListener('keydown', operationKeyDown);

        };
    }, []);
    const countUp = () => {
        setCount(prevCount => prevCount + 1);
    };
    const countDown = () => {
        setCount(prevCount => prevCount - 1);
    };
    
    return (
        <div>
            <h1>Task Counter: {count}</h1>
             <button className='count-button' onClick={countDown}>Count It Down</button>
            <button className='count-button'onClick={countUp}>Count It Up</button>
            <button className='count-button' onClick={() => {
                setCount(0); setHistory([]);}}>Reset</button>
            <div className='step'>
            <small className='step-value'>Step Value: 1</small>
            </div>

            <div className='history'>
                <h2>Previous Counts:</h2>
                <ul>
                {history.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
                </ul>
            </div>

        </div>
    );
}
export default AdvancedCounter;

