import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, FlatList } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

interface Round {
  id: string;
  name: string;
  ongoing?: boolean;
}

interface Tournament {
  tour: {
    id: string;
    name: string;
    image: string;
    tier: number;
  };
  rounds: Round[];
}

export default function App() {
const [tournaments, setTournaments] = useState<Tournament[]>([]);
useEffect(() => {
  async function fetchTournaments() {
    const response = await fetch('https://lichess.org/api/broadcast?nb=30');
    const text = await response.text();
    const lines = text.trim().split('\n');    
    const all = lines.map(line=>JSON.parse(line));
    const elite = all.filter(t => t.tour.tier === 5);
    setTournaments(elite);
  }

  fetchTournaments();
}, []);
  return (
	  <SafeAreaProvider>
    <SafeAreaView style={styles.container}>
    <StatusBar style='auto'/>
    <FlatList
  data={tournaments}
  keyExtractor={item => item.tour.id}
  renderItem={({ item }) => (
    <Text>{item.tour.name}</Text>
  )}
/>
    </SafeAreaView>
    </SafeAreaProvider>
  );
}




const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
