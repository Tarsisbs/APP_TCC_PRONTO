import React, {useEffect, useState} from 'react';
import {View, Text, FlatList, StyleSheet, ImageBackground, ActivityIndicator} from 'react-native';
import axios from 'axios';
import formatarData from '../../utils/formatarData';

const BASE_URL = "https://backendapptcc-production.up.railway.app";

export default function TelaFluxo() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    axios.get(`${BASE_URL}/fluxo_caixa`)
      .then(res => mounted && setRows(res.data))
      .catch(err => console.warn('Fluxo fetch error', err))
      .finally(() => mounted && setLoading(false));

    return () => (mounted = false);
  }, []);

  const renderItem = ({item}) => {
    const dataMov = formatarData(item.data_movimento || item.data);
    const tipo = item.tipo?.toUpperCase() || "";
    const valor = `R$ ${Number(item.valor).toFixed(2)}`;
    const descricao = item.descricao || "";

    return (
        <View style={styles.card}>
            <Text style={styles.cardTitle}>Data do movimento: {dataMov}</Text>

            <View style={styles.line}>
            <Text style={styles.label}>Tipo:</Text>
            <Text style={styles.value}>{tipo}</Text>
            </View>

            <View style={styles.line}>
            <Text style={styles.label}>Valor:</Text>
            <Text style={styles.value}>{valor}</Text>
            </View>

            <View style={styles.line}>
            <Text style={styles.label}>Descrição:</Text>
            <Text style={styles.value}>{descricao}</Text>
            </View>
        </View>
    );
  };

  if (loading) {
    return (
      <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ImageBackground 
        source={require('../../../assets/fundo_páginas.png')}
        style={styles.background}
    >

        <View style={styles.container}>
        <Text style={styles.title}>Fluxo de Caixa</Text>

        <FlatList
            data={rows}
            renderItem={renderItem}
            keyExtractor={(item)=>String(item.id)}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{paddingBottom:50}}
        />
        </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    padding:15,
  },

  background: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },

  title: {
    fontSize:26,
    fontWeight:"800",
    textAlign:"center",
    marginBottom:15,
  },

  card: {
    backgroundColor:"#ffffff",
    padding:12,
    marginBottom:15,
    borderRadius:10,
  },

  cardTitle: {
    fontSize:18,
    fontWeight:"700",
    marginBottom:6,
    color:"#000",
    borderBottomColor:"#9b0b0b",
    borderBottomWidth:2,
    paddingBottom:4,
  },

  line: {
    flexDirection:"row",
    marginTop:4,
    borderBottomColor:"#000000ff",
    borderBottomWidth:2,
    paddingBottom:4,
  },

  label: {
    fontSize:16,
    fontWeight:"700",
    width:90,
  },

  value: {
    fontSize:16,
    flex:1,
    flexWrap:"wrap",
  },
});
