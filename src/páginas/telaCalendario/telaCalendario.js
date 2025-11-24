import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ImageBackground, StyleSheet, ActivityIndicator } from 'react-native';
import axios from 'axios';
import formatarData from '../../utils/formatarData';

const BASE_URL = "https://backendapptcc-production.up.railway.app";

export default function telaCalendario() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    axios.get(`${BASE_URL}/calendario`)
      .then(res => {
        if (mounted) {
          // garante que sempre será array
          const lista = Array.isArray(res.data)
            ? res.data
            : Array.isArray(res.data.calendario)
              ? res.data.calendario
              : [];

          setEvents(lista);
        }
      })
      .catch(err => console.warn('Calendar fetch error', err))
      .finally(() => mounted && setLoading(false));

    return () => mounted = false;
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.title}>
        {item.horario || 'não informado'} Hr - {formatarData(item.data)}
      </Text>

      <View style={styles.underline} />

      <Text style={styles.text}>Tipo: {item.tipo}</Text>
      <Text style={styles.text}>{item.nome}</Text>

      <View style={styles.underline} />
    </View>
  );

  if (loading)
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator />
      </View>
    );

  // garante que sort não quebra
  events.sort((a,b)=> new Date(a.data) - new Date(b.data))
  
  const eventosOrdenados = events;

  return (
    <ImageBackground 
        source={require('../../../assets/fundo_páginas.png')}
        style={styles.background}
    >
        <View style={styles.container}>
            <Text style={{ fontSize: 22, fontWeight: "bold", margin: 20 }}>
                Calendário
            </Text>

            <FlatList
                data={eventosOrdenados}
                keyExtractor={(item) => String(item.id)}
                renderItem={renderItem}
                contentContainerStyle={{ padding: 16 }}
            />
        </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
        width: '100%',
        height: '100%'
 },

  item: {
    paddingVertical: 12,
    marginBottom: 18,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  underline: {
    height: 2, backgroundColor: '#9b0b0b', marginVertical: 8
  },
  text: {
    fontSize: 18,
    marginBottom: 6
  }
});
