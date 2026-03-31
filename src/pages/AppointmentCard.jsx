import React from 'react';
import './AgendaStyles.css';

export const AppointmentCard = ({ time, clientName, service, status }) => {
  const statusClass = `status-${status}`;

  return (
    <div className={`appointment-card ${statusClass}`} onClick={() => alert(`Abrindo detalhes de ${clientName}`)}>
      <span className="time">{time}</span>
      <span className="client-name">{clientName}</span>
      <span className="service">{service}</span>
    </div>
  );
};