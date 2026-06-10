import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAnimal, recordCheckin } from '../lib/api';
import { animalEmoji, iucnClass } from '../lib/animalEmoji';

export default function AnimalProfile() {
  const { id } = useParams();
  const [animal, setAnimal] = useState(null);

  useEffect(() => {
    getAnimal(id).then(data => {
      setAnimal(data);
      recordCheckin(id);
    });
  }, [id]);

  if (!animal) {
    return (
      <div className="empty" style={{ paddingTop: 80 }}>
        <div className="empty-icon">⏳</div>
        <p>Loading…</p>
      </div>
    );
  }

  if (animal.error) {
    return (
      <div className="empty" style={{ paddingTop: 80 }}>
        <div className="empty-icon">😕</div>
        <p>Animal not found.</p>
        <Link to="/animals" className="btn btn-outline" style={{ marginTop: 16 }}>Back to Animals</Link>
      </div>
    );
  }

  return (
    <>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)' }}>
        <Link to="/animals" style={{ color: 'var(--green)', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>
          ← Back
        </Link>
      </div>

      <div className="profile-hero">
        <div className="profile-emoji">{animalEmoji(animal)}</div>
        <h1>{animal.name}</h1>
        <p className="sci">{animal.scientificName}</p>
        <span className={`iucn-badge ${iucnClass(animal.iucnStatus)}`} style={{ marginTop: 10, display: 'inline-block' }}>
          {animal.iucnStatus}
        </span>
      </div>

      <div className="profile-section">
        <h2>About</h2>
        <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--text)' }}>{animal.description}</p>
      </div>

      <div className="profile-section">
        <h2>Details</h2>
        <div className="profile-grid">
          <div className="profile-stat">
            <div className="label">Habitat</div>
            <div className="value">{animal.habitat}</div>
          </div>
          <div className="profile-stat">
            <div className="label">Diet</div>
            <div className="value">{animal.diet}</div>
          </div>
          <div className="profile-stat">
            <div className="label">Category</div>
            <div className="value" style={{ textTransform: 'capitalize' }}>{animal.category}</div>
          </div>
          <div className="profile-stat">
            <div className="label">Enclosure</div>
            <div className="value">{animal.enclosure}</div>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <h2>Fun Facts</h2>
        {animal.funFacts?.map((fact, i) => (
          <div key={i} className="fun-fact">💡 {fact}</div>
        ))}
      </div>

      <div style={{ padding: '16px', borderBottom: '1px solid var(--border)' }}>
        <Link to="/map" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
          🗺️ Find on Map
        </Link>
      </div>
    </>
  );
}
