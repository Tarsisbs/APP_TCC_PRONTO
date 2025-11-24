import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { ImageBackground } from 'react-native';
import styles from './style';
import api, { API_BASE } from '../../api';

export default function telaCadastro({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!nome || !email || !senha) {
      Alert.alert('Erro', 'Preencha todos os campos.');
      return;
    }
    try {
      setLoading(true);
      const resp = await api.post('/register', { nome, email, senha });
      if (resp.data.success) {
        Alert.alert('Sucesso', 'Usuário cadastrado com sucesso!');
        navigation.replace('Login');
      } else {
        Alert.alert('Erro', resp.data.error || 'Falha ao registrar');
      }
    } catch (err) {
      console.log(err?.response?.data || err.message);
      const msg = err?.response?.data?.error || 'Erro ao registrar';
      Alert.alert('Erro', msg);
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
        <View style={styles.container_cadastro}>
          <Text style={styles.title}>Criar Conta</Text>
          <TextInput
            placeholder="Nome completo"
            value={nome}
            onChangeText={setNome}
            style={styles.input}
          />
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            style={styles.input}
          />
          <TextInput
            placeholder="Senha"
            value={senha}
            onChangeText={setSenha}
            secureTextEntry
            style={styles.input}
          />
          {loading ? (
            <ActivityIndicator />
          ) : (
            <TouchableOpacity style={styles.button} title="Registrar" onPress={handleRegister}> <Text style={styles.texto}> Entrar </Text> </TouchableOpacity>
          )}

          <View style={styles.irLogin}>
            <Text style={styles.textoLogin1}>Já tem uma conta?</Text>
            <TouchableOpacity style={styles.buttonLogin} title="Login" onPress={() => navigation.navigate('Login')}>
              <Text style={styles.textoLogin2}> Fazer Login </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}