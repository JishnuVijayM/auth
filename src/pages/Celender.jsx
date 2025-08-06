import React, { useState } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const locales = {
    'en-US': require('date-fns/locale/en-US'),
};

const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
});

const Celender = () => {
    const [events, setEvents] = useState([]);

    const handleSelectSlot = ({ start, end }) => {

        const title = prompt('Enter Event Title');
        const desc = prompt('Enter Description');
        if (title) {
            setEvents([...events, { title, start, end, desc }]);
        }
    };

    console.log(events);


    const handleSelectEvent = (event) => {
        alert(`Event: ${event.title}\nDescription: ${event.desc || 'No description'}`);
    };

    return (
        <div style={{ height: '100vh', padding: '20px' }} className='relative'>

            {/* <div className="absolute top-1/2 left-1/2 h-1/3 w-1/3 bg-red-100 transform -translate-x-1/2 -translate-y-1/2 z-30 rounded-md flex justify-center items-center">
                <label htmlFor="">Name</label><input type="text" name="" id="" className='border-2 border-black rounded-sm' /> <br />
                <label htmlFor="">Name</label><input type="text" name="" id="" className='border-2 border-black rounded-sm' /> 

            </div> */}



            <Calendar
                onRangeChange={true}
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                style={{ height: 600 }}
                selectable={true}
                onSelectSlot={handleSelectSlot}
                onSelectEvent={handleSelectEvent}
            />
        </div>
    );
};

export default Celender;
