import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';

import { inserirProduto, atualizarProduto } from '../database/database';

export default function CadastroProdutoScreen({ navigation, route }) {
  const { produto, isEditing, userId: routeUserId } = route.params || {};
  const [nome, setNome] = useState(produto?.nome || '');
  const [quantidade, setQuantidade] = useState(String(produto?.quantidade || ''));
  const [preco, setPreco] = useState(String(produto?.preco || ''));

  const screenTitle = isEditing ? "Editar Produto" : "Cadastrar Produto";

  const salvarProduto = async () => {
    if (!nome || !quantidade || !preco) {
      Alert.alert('Erro', 'Preencha todos os campos!');
      return;
    }

    const quantidadeInt = parseInt(quantidade);
    const precoFloat = parseFloat(preco.replace(',', '.'));

    try {
      if (isEditing) {
        await atualizarProduto(
          produto.id,
          nome,
          quantidadeInt,
          precoFloat
        );
        Alert.alert('Sucesso', 'Produto atualizado!');
      } else {
        const finalUserId = routeUserId || 1;

        await inserirProduto(
          nome,
          quantidadeInt,
          precoFloat,
          finalUserId
        );
        Alert.alert('Sucesso', 'Produto cadastrado!');
      }

      navigation.goBack();
    } catch (e) {
      console.warn("Erro ao salvar/atualizar o app:", e);
      Alert.alert('Erro', 'Falha ao salvar o produto.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{screenTitle}</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do produto"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Quantidade"
        keyboardType="numeric"
        value={quantidade}
        onChangeText={setQuantidade}
      />

      <TextInput
        style={styles.input}
        placeholder="Preço"
        keyboardType="numeric"
        value={preco}
        onChangeText={setPreco}
      />

      <TouchableOpacity style={styles.button} onPress={salvarProduto}>
        <Text style={styles.buttonText}>{isEditing ? 'Salvar Alterações' : 'Salvar Produto'}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.secondaryButtonText}>Voltar</Text>
      </TouchableOpacity>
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
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  secondaryButton: {
    marginTop: 10,
    padding: 15,
    alignItems: 'center'
  },
  secondaryButtonText: {
    color: '#007AFF',
    fontSize: 16
  }
});