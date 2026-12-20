'use client';

import { useEffect, useState } from 'react';
import { charger, dateFr, type Devoir } from '../../planning';

export default function Planning() {
  const [items, setItems] = useState<Devoir[]>([]);
  const [info, setInfo] = useState('Chargement…');
  useEffect(() => {
    charger(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001')
      .then((data) => {
        setItems(data);
        setInfo(data.length ? '' : 'Aucun devoir prévu.');
      })
      .catch(() => setInfo('Planning indisponible. Vérifie que l’API est lancée.'));
  }, []);
  return (
    <main style={{ maxWidth: 620, margin: '10vh auto', padding: 20 }}>
      <strong style={{ color: '#006c60' }}>EduFollow</strong>
      <h1>Devoirs à rendre</h1>
      <div role="status">{info}</div>
      {items.map((item) => (
        <article
          key={item.id}
          style={{
            padding: 22,
            marginTop: 16,
            borderRadius: 14,
            background: 'white',
            borderLeft: '5px solid #00796a',
          }}
        >
          <time dateTime={item.echeance}>{dateFr(item.echeance)}</time>
          <h2 style={{ fontSize: 19, marginBottom: 0 }}>{item.titre}</h2>
        </article>
      ))}
    </main>
  );
}
