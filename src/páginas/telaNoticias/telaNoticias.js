import React, { useEffect, useState } from 'react';
import { View, Text, ImageBackground, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import formatarData from '../../utils/formatarData';
import styles from './style';

export default function telaNoticias({ navigation }) {

  const [noticias, setNoticias] = useState([]);

  const logout = async () => {
    await AsyncStorage.clear();
    navigation.replace('Login');
  };

  useEffect(() => {
    fetch("https://backendapptcc-production.up.railway.app/api/noticias")
      .then(res => res.json())
      .then(data => setNoticias(data))
      .catch(err => console.log(err));
  }, []);

  return (
    <ImageBackground 
      source={require('../../../assets/fundo_páginas.png')}
      style={styles.background}
    >

      <View style={{ flex: 1, padding: 20 }}>
        <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 15 }}>
          Notícias
        </Text>

        <FlatList
          data={noticias}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={{ marginBottom: 15, borderBottomWidth: 1, paddingBottom: 8, borderBottomColor: "#9b0b0b" }}>
              <Text style={{ fontWeight: "bold", fontSize: 18 }}>
                {item.titulo}
              </Text>

              <Text style={{ marginTop: 5, fontSize: 18 }}>
                {item.conteudo}
              </Text>

              {/* DATA NO FINAL */}
              <Text style={{ marginTop: 8, fontStyle: "italic", color: "#555" }}>
                Publicado em: {formatarData(item.data_publicacao)}
              </Text>
            </View>
          )}
        />
      </View>

    </ImageBackground>
  );
}
