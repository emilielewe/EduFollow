import { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { charger, dateFr, type Devoir } from '../planning';

export default function App() {
  const [items, setItems] = useState<Devoir[]>([]);
  const [info, setInfo] = useState('Chargement…');
  useEffect(() => {
    charger(process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:3001')
      .then((data) => {
        setItems(data);
        setInfo(data.length ? '' : 'Aucun devoir prévu.');
      })
      .catch(() => setInfo('Planning indisponible. Vérifie l’adresse de l’API.'));
  }, []);
  return (
    <ScrollView
      style={{ backgroundColor: '#eff5f5' }}
      contentContainerStyle={{ padding: 24, paddingTop: 72 }}
    >
      <Text style={{ color: '#006c60', fontWeight: 'bold' }}>EduFollow</Text>
      <Text style={{ fontSize: 28, fontWeight: 'bold', color: '#17354a' }}>Devoirs à rendre</Text>
      {info ? <Text>{info}</Text> : null}
      {items.map((item) => (
        <View
          key={item.id}
          style={{ backgroundColor: 'white', padding: 20, marginTop: 16, borderRadius: 14 }}
        >
          <Text style={{ color: '#006c60' }}>{dateFr(item.echeance)}</Text>
          <Text style={{ fontSize: 18, fontWeight: '600' }}>{item.titre}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
