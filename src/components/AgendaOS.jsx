import React, { useState } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import ptBR from 'date-fns/locale/pt-BR';

import 'react-big-calendar/lib/css/react-big-calendar.css';
import './AgendaOS.css'; 

const locales = {
  'pt-BR': ptBR,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const mockEvents = [
  {
    title: 'Ana Silva - Corte',
    start: new Date(2023, 10, 15, 14, 0), // Ano, Mês (0-11), Dia, Hora, Minuto
    end: new Date(2023, 10, 15, 15, 30),
    status: 'confirmed'
  },
  {
    title: 'Carlos - Barba',
    start: new Date(2023, 10, 15, 16, 0),
    end: new Date(2023, 10, 15, 17, 0),
    status: 'pending'
  }
];

export const AgendaOS = () => {
  const [events, setEvents] = useState(mockEvents);
  const eventStyleGetter = (event) => {
    let neonColor = 'var(--neon-cyan)'; // Padrão

    if (event.status === 'confirmed') neonColor = 'var(--neon-cyan)';
    if (event.status === 'pending') neonColor = 'var(--neon-orange)';
    if (event.status === 'canceled') neonColor = 'var(--neon-red)';

    const style = {
      backgroundColor: 'var(--bg-card)',
      color: 'var(--text-main)',
      border: 'none',
      borderLeft: `4px solid ${neonColor}`,
      borderRadius: '6px',
      boxShadow: `0 2px 8px ${neonColor}20`,
      display: 'block'
    };
    
    return { style };
  };

  return (
    <div className="agenda-wrapper">
      <h2 style={{ color: 'var(--neon-cyan)', marginBottom: '20px' }}>AGENDA_</h2>
      
      <div className="calendar-container">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          defaultView="week"
          views={['month', 'week', 'day']}
          culture="pt-BR"
          eventPropGetter={eventStyleGetter}
          style={{ height: 'calc(100vh - 150px)' }}
        />
      </div>
    </div>
  );
};