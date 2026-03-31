import React, { useState } from 'react';
import { AppointmentCard } from './AppointmentCard';

const mockAppointments = [
  { id: 1, time: '14:00 - 15:30', clientName: 'Ana Silva', service: 'Corte e Hidratação', status: 'confirmed' },
  { id: 2, time: '16:00 - 17:00', clientName: 'Carlos Mendes', service: 'Barboterapia', status: 'pending' },
  { id: 3, time: '17:30 - 18:30', clientName: 'Mariana Luz', service: 'Limpeza de Pele', status: 'canceled' },
];

export const Agenda = () => {
  const [view, setView] = useState('day');

  return (
    <div className="agenda-container" style={{ padding: '20px', color: 'var(--text-main)' }}>
      
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h2 style={{ color: 'var(--neon-cyan)', margin: 0 }}>AGENDA_</h2>
        
        <div className="view-controls" style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setView('day')} style={{ background: 'var(--bg-card)', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>Dia</button>
          <button onClick={() => setView('week')} style={{ background: 'var(--bg-card)', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>Semana</button>
        </div>
      </header>

      <div className="daily-grid" style={{ display: 'grid', gap: '10px' }}>
        {mockAppointments.map((appt) => (
          <AppointmentCard 
            key={appt.id}
            time={appt.time}
            clientName={appt.clientName}
            service={appt.service}
            status={appt.status}
          />
        ))}
      </div>

    </div>
  );
};