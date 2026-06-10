import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTodayEvents } from '../lib/api';

const DAY_NAMES = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

function formatTime(time) {
  const [h, m] = time.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}:${String(m).padStart(2,'0')} ${ampm}`;
}

function isPast(time) {
  const now = new Date();
  const [h, m] = time.split(':').map(Number);
  return now.getHours() > h || (now.getHours() === h && now.getMinutes() > m);
}

function isNext(time, events) {
  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const upcoming = events.filter(e => {
    const [h, m] = e.time.split(':').map(Number);
    return h * 60 + m > nowMins;
  });
  return upcoming.length > 0 && upcoming[0].time === time;
}

export default function TodayPage() {
  const [events, setEvents] = useState([]);
  const today = DAY_NAMES[new Date().getDay()];

  useEffect(() => { getTodayEvents().then(setEvents); }, []);

  const upcoming = events.filter(e => !isPast(e.time));
  const past = events.filter(e => isPast(e.time));

  return (
    <>
      <div className="page-header">
        <h1>Today at the Zoo</h1>
        <p>{today} · {upcoming.length} events still ahead</p>
      </div>

      {events.length === 0 && (
        <div className="empty">
          <div className="empty-icon">📅</div>
          <p>No events scheduled for today.<br />Check back tomorrow!</p>
        </div>
      )}

      {upcoming.length > 0 && (
        <>
          <p className="section-title">Coming Up</p>
          <div className="card-list">
            {upcoming.map(event => (
              <EventCard key={event.id} event={event} highlight={isNext(event.time, events)} />
            ))}
          </div>
        </>
      )}

      {past.length > 0 && (
        <>
          <p className="section-title" style={{ color: 'var(--border)' }}>Earlier Today</p>
          <div className="card-list" style={{ opacity: 0.5 }}>
            {past.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </>
      )}
    </>
  );
}

function EventCard({ event, highlight }) {
  return (
    <div className="event-card" style={highlight ? { borderColor: 'var(--green)', borderWidth: 2 } : {}}>
      <div className="event-time-col">
        <span className="event-time">{formatTime(event.time)}</span>
        <div className={`event-type-dot dot-${event.type}`} />
      </div>
      <div className="event-info" style={{ flex: 1 }}>
        <h3>
          {highlight && <span style={{ color: 'var(--green)', marginRight: 6 }}>▶</span>}
          {event.title}
        </h3>
        <p>{event.description}</p>
        <div className="event-location">📍 {event.location} · {event.duration} min</div>
        {event.animalId && (
          <Link to={`/animals/${event.animalId}`}
            style={{ fontSize: 12, color: 'var(--green)', fontWeight: 600, display: 'inline-block', marginTop: 6 }}>
            View animal →
          </Link>
        )}
      </div>
    </div>
  );
}
