import React, { useState, useEffect } from "react";

function RealTimeClock() {
    // Store the current time in state
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        // Set up interval to update the clock every second
        const intervalId = setInterval(() => {
            setTime(new Date()); // Update with current time
        }, 1000);

        // Cleanup interval on component unmount
        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className="text-center p-4">
            <h1>Real-Time Clock</h1>
            <h2>{time.toLocaleTimeString()}</h2>
        </div>
    );
}

export default RealTimeClock;
