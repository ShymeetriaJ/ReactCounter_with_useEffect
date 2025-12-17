import React, { useEffect, useState, useRef } from 'react';

export function AdvancedCounter() {
    const [count, setCount] = useState<number>(() => {
        const savedCount =localStorage.getItem("count");
        return savedCount ? parseInt(savedCount) : 0;
    });
    const [step, setStep] = useState<number>(() => {
        const savedStep = localStorage.getItem("step");
        return savedStep ? parseInt(savedStep) : 1;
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
        localStorage.setItem("step", step.toString());
    }, [step]);

    useEffect(() => {
        const operationKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'ArrowUp') {
                countUp()
            }
            if (event.key === 'ArrowDown') {
                countDown()
            }
        }
        document.addEventListener('keydown', operationKeyDown);
        return () => {document.removeEventListener('keydown', operationKeyDown);
        };
    }, []);
    const countUp = () => {
        setCount(prevCount => prevCount + step);
    };
    const countDown = () => {
        setCount(prevCount => prevCount - step);
    };
    
    return (
        <div>
            <h1>Task Counter: {count}</h1>
             <button className='count-button' onClick={countDown}>Count It Down</button>
            <button className='count-button'onClick={countUp}>Count It Up</button>
            <button className='count-button' onClick={() => {
                setCount(0); setHistory([]);}}>Reset</button>

            <p className='step-value'>Step Value: {step}</p>
            <label className='change-value'>Change Step Value:</label>
            <input 
            className='input-step' 
            type='number' 
            placeholder='Enter Step Value'
            value={step} 
            onChange={(e) => {
                const newValue = Number(e.target.value);
                setStep(newValue || 1);}}>
            </input>

            <div className='history'>
                <h3>Previous Counts:</h3>
                <ul>
                {history.map((item, index) => (
                    <li className='the-list' key={index}>{item}</li>
                ))}
                </ul>
            </div>

        </div>
    );
}
export default AdvancedCounter;

