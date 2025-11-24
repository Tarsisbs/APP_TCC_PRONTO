import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, ActivityIndicator } from 'react-native';
import { ImageBackground } from 'react-native';
import styles from './style';
import api, { API_BASE } from '../../api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Preencha email e senha.');
      return;
    }
    try {
      setLoading(true);
      const resp = await api.post('/login', { email, senha });
      if (resp.data && resp.data.token) {
        await AsyncStorage.setItem('token', resp.data.token);
        await AsyncStorage.setItem('tipo_usuario', resp.data.tipo_usuario || 'usuario');
        await AsyncStorage.setItem('nome', resp.data.nome || '');
        
        navigation.replace("HomeTabs");

      } else {
        Alert.alert('Erro', 'Resposta inesperada do servidor');
      }
    } catch (err) {
      console.log(err?.response?.data || err.message);
      const msg = err?.response?.data?.error || 'Erro ao autenticar';
      Alert.alert('Falha', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground 
            source={require('../../../assets/Fundo_app.png')}
            style={styles.background}
    >

      <View style={styles.container}>
          <View style={styles.container_login}>
              <Text style={styles.title}>Login</Text>
              <TextInput placeholder="Email" autoCapitalize="none" style={styles.input} value={email} onChangeText={setEmail} />
              <TextInput placeholder="Senha" secureTextEntry style={styles.input} value={senha} onChangeText={setSenha} />
              {loading ? <ActivityIndicator /> : <TouchableOpacity style={styles.button} title="Entrar" onPress={handleLogin}> <Text style={styles.texto}> Entrar </Text> </TouchableOpacity>}

              <View style={styles.criarConta}>
                <Text style={styles.textoCriar1}>Não tem uma conta?</Text>
                <TouchableOpacity style={styles.buttonCriar} title="Criar nova conta" onPress={() => navigation.navigate('Cadastro')}>
                  <Text style={styles.textoCriar2}> Criar nova conta </Text>
                </TouchableOpacity>
              </View>
          </View>
      </View>
    </ImageBackground>
  );
}