import React, { useState, useEffect } from 'react';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import format from 'date-fns/format';
import parse from 'date-fns/parse';
import startOfWeek from 'date-fns/startOfWeek';
import getDay from 'date-fns/getDay';
import ptBR from 'date-fns/locale/pt-BR';

import 'react-big-calendar/lib/css/react-big-calendar.css';
import './AgendaOS.css'; 

const locales = { 'pt-BR': ptBR };
const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales });

export const AgendaOs = () => {
  const [events, setEvents] = useState(() => {
    const dadosSalvos = localStorage.getItem("@beautyflow:agendamentos");
    if (dadosSalvos) {
      const parsed = JSON.parse(dadosSalvos);
      return parsed.map(ev => ({
        ...ev,
        start: new Date(ev.start),
        end: new Date(ev.end)
      }));
    }
    return []; 
  });

  const [showModal, setShowModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [novoServico, setNovoServico] = useState({ cliente: '', servico: '' });

  useEffect(() => {
    localStorage.setItem("@beautyflow:agendamentos", JSON.stringify(events));
  }, [events]);

  const handleSelectSlot = (slotInfo) => {
    setSelectedSlot(slotInfo);
    setShowModal(true);
  };

  const handleSelectEvent = (event) => {
    const confirmar = window.confirm(`Deseja remover o agendamento de ${event.title}?`);
    if (confirmar) {
      setEvents(events.filter(e => e !== event));
    }
  };

  const salvarAgendamento = () => {
    if (novoServico.cliente && novoServico.servico) {
      const novoEvento = {
        title: `${novoServico.cliente.toUpperCase()} - ${novoServico.servico}`,
        start: selectedSlot.start,
        end: selectedSlot.end,
        status: 'pending'
      };
      setEvents([...events, novoEvento]);
      fecharModal();
    }
  };

  const fecharModal = () => {
    setShowModal(false);
    setNovoServico({ cliente: '', servico: '' });
  };

  const eventStyleGetter = (event) => {
    let neonColor = '#00f2fe';
    if (event.status === 'pending') neonColor = '#f59e0b';
    return {
      style: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderLeft: `4px solid ${neonColor}`,
        color: '#fff',
        borderRadius: '4px',
        padding: '2px 5px',
        fontSize: '12px'
      }
    };
  };

  // --- ESTILOS ---
  const overlayStyle = {
    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
    background: 'rgba(0, 0, 0, 0.8)', backdropFilter: 'blur(4px)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999
  };

  const modalStyle = {
    background: '#151924', border: '1px solid #00f2fe', padding: '30px',
    borderRadius: '16px', width: '400px', boxShadow: '0 0 30px rgba(0, 242, 254, 0.2)'
  };

  const inputStyle = {
    width: '100%', background: '#0b0f19', border: '1px solid #2a2f42',
    color: 'white', padding: '12px', borderRadius: '8px', marginBottom: '15px', outline: 'none'
  };

  return (
    <div className="agenda-wrapper" style={{ height: 'calc(100vh - 40px)', position: 'relative' }}>
      <h2 style={{ color: '#00f2fe', marginBottom: '20px', textShadow: '0 0 10px rgba(0, 242, 254, 0.3)' }}>
        AGENDA_
      </h2>
      
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        selectable={true}
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        eventPropGetter={eventStyleGetter}
        culture="pt-BR"
        style={{ height: '90%' }}
        messages={{
          next: "Próximo", previous: "Anterior", today: "Hoje",
          month: "Mês", week: "Semana", day: "Dia"
        }}
      />

      {showModal && (
        <div style={overlayStyle}>
          <div style={modalStyle}>
            <h4 style={{ color: '#00f2fe', marginBottom: '20px' }}>Novo Agendamento</h4>
            <label style={{ color: '#94a3b8', fontSize: '13px' }}>NOME DO CLIENTE</label>
            <input 
              style={inputStyle} 
              autoFocus
              value={novoServico.cliente}
              onChange={(e) => setNovoServico({...novoServico, cliente: e.target.value})}
            />
            <label style={{ color: '#94a3b8', fontSize: '13px' }}>SERVIÇO</label>
            <input 
              style={inputStyle} 
              value={novoServico.servico}
              onChange={(e) => setNovoServico({...novoServico, servico: e.target.value})}
              placeholder="Ex: Unha, Cabelo..."
            />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button onClick={salvarAgendamento} style={{ flex: 1, background: '#00f2fe', color: '#0a0f1d', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                CONFIRMAR
              </button>
              <button onClick={fecharModal} style={{ flex: 1, background: 'transparent', color: '#94a3b8', border: '1px solid #2a2f42', padding: '12px', borderRadius: '8px', cursor: 'pointer' }}>
                CANCELAR
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};