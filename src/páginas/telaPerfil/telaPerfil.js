import React, {useEffect, useState} from 'react';
import {View, Text, ImageBackground, StyleSheet, TouchableOpacity, Alert} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const BASE_URL = "https://backendapptcc-production.up.railway.app";

export default function telaPerfil({navigation}) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');

        const res = await axios.get(`${BASE_URL}/perfil`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setUser(res.data);

      } catch (e) {
        console.warn('profile fetch', e.response?.data || e);
      }
    };
    load();
  }, []);

  const logout = async () => {
    await AsyncStorage.removeItem('userToken');
    Alert.alert('Logout', 'Você foi deslogado.');
    navigation.replace('Login');
  };

  return (
    <ImageBackground 
      source={require('../../../assets/fundo_páginas.png')}
      style={styles.background}
    >
        <View style={styles.container}>
        <View style={styles.top}>
            <View style={styles.avatarPlaceholder}><Text style={{fontSize:40}}>👤</Text></View>
            <View style={{marginLeft:16}}>
              <Text style={styles.name}>{user?.nome || 'Tarsis'}</Text>
              <Text style={styles.email}>{user?.email || 'tarsisbs@gmail.com'}</Text>
            </View>
        </View>

        <View style={{marginTop:24}}>
            <View style={styles.infoBox}>
              <Text style={styles.infoText}>Nome de usuário: {user?.nome || 'Tarsis'}</Text>
            </View>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>E-mail: {user?.email || 'tarsisbs@gmail.com'}</Text>
            </View>
        </View>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
            <Text style={{color:'#fff', fontWeight:'700'}}>Sair</Text>
        </TouchableOpacity>
        </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {flex:1, padding:18, backgroundColor:'#fff'},

  background: {
    width: '100%',
    height: '100%'
  },

  top: {flexDirection:'row', alignItems:'center', marginTop:20},
  avatarPlaceholder: {
    width:110,
    height:110,
    borderRadius:60,
    backgroundColor:'#eee',
    alignItems:'center',
    justifyContent:'center'
  },
  name: {fontSize:20, fontWeight:'800'},
  email: {marginTop:6, fontSize:16, color:'#333'},
  infoBox: {
    backgroundColor:'#ddd',
    padding:14,
    borderRadius:24,
    marginBottom:12
  },
  infoText: {fontWeight:'700'},
  logoutBtn: {
    marginTop:28,
    backgroundColor:'#9b0b0b',
    padding:14,
    borderRadius:12,
    alignItems:'center'
  }
});
