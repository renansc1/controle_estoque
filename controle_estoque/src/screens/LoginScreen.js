import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView, Image} from "react-native";
import { loginUser } from "../database/database";
const appIcon = require('../../assets/logo.png');

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const logar = async () => {
    if (!email || !senha) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }

    try {
      const usuario = await loginUser(email.trim(), senha.trim());

      if (usuario) {
        Alert.alert("Bem-vindo", usuario.nome);
        navigation.navigate("Home", { userId: usuario.id });
      } else {
        Alert.alert("Erro", "Email ou senha incorretos");
      }
    } catch (err) {
      console.log("Erro ao logar:", err);
      Alert.alert("Erro", "Não foi possível realizar login");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image 
        source={appIcon} 
        style={styles.logo} 
      />
      
      <Text style={styles.titulo}>Login</Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Senha"
        style={styles.input}
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <View style={styles.buttonContainer}>
        <Button title="Entrar" onPress={logar} />
      </View>

      <View style={styles.secondaryButtonContainer}>
        <Button
          title="Criar conta"
          onPress={() => navigation.navigate("Cadastro")}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    marginTop: 20,
    color: '#333',
  },
  logo: {
        width: 100,
        height: 100, 
        alignSelf: 'center',
        marginBottom: 10,
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  buttonContainer: {
    marginTop: 10,
  },
  secondaryButtonContainer: {
    marginTop: 15,
  }
});