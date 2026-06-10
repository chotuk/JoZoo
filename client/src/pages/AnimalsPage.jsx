import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getAnimals, getTop5 } from '../lib/api';
import { animalEmoji, iucnClass } from '../lib/animalEmoji';

const CATEGORIES = ['All', 'Mammal', 'Bird', 'Reptile', 'Amphibian', 'Invertebrate'];

const RANK_CLASS = ['gold', 'silver', 'bronze', '', ''];

export default function AnimalsPage() {
  const [animals, setAnimals] = useState([]);
  const [top5, setTop5] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const load = useCallback(() => {
    const params = {};
    if (category !== 'All') params.category = category.toLowerCase();
    if (search) params.search = search;
    getAnimals(params).then(setAnimals);
  }, [category, search]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { getTop5().then(setTop5); }, []);

  return (
    <>
      <div className="page-header">
        <h1>Animals</h1>
        <p>Explore all {animals.length} species at the Zoo</p>
      </div>

      <div className="search-bar">
        <input
          type="search"
          placeholder="Search animals…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="filter-pills">
        {CATEGORIES.map(c => (
          <button
            key={c}
            className={`pill${category === c ? ' active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {!search && category === 'All' && top5.length > 0 && (
        <>
          <p className="section-title">⭐ Top 5 Most Visited</p>
          <div className="card" style={{ margin: '0 16px' }}>
            {top5.map((animal, i) => (
              <Link key={animal.id} to={`/animals/${animal.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="top5-item">
                  <span className={`top5-rank ${RANK_CLASS[i] || ''}`}>{i + 1}</span>
                  <div className="animal-avatar" style={{ width: 40, height: 40, fontSize: 20 }}>
                    {animalEmoji(animal)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{animal.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{animal.checkins} visits today</div>
                  </div>
                  <span className="chevron">›</span>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}

      <p className="section-title">
        {category === 'All' ? 'All Animals' : CATEGORIES.find(c => c === category)}
      </p>

      <div className="card-list">
        {animals.length === 0 && (
          <div className="empty">
            <div className="empty-icon">🔍</div>
            <p>No animals found matching your search.</p>
          </div>
        )}
        {animals.map(animal => (
          <Link key={animal.id} to={`/animals/${animal.id}`} className="animal-card">
            <div className="animal-avatar">{animalEmoji(animal)}</div>
            <div className="animal-card-info">
              <h3>{animal.name}</h3>
              <p>{animal.enclosure}</p>
            </div>
            <span className={`iucn-badge ${iucnClass(animal.iucnStatus)}`}>{animal.iucnStatus}</span>
            <span className="chevron">›</span>
          </Link>
        ))}
      </div>
    </>
  );
}
