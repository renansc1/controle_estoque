import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Alert,
} from 'react-native';

import {
  inserirProduto,
  buscarProdutos,
  removerProduto
} from "../database/database";

export default function ProdutosScreen({ route, navigation }) {
  const { userId } = route.params;

  const [produtos, setProdutos] = useState([]);
  const [nome, setNome] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [preco, setPreco] = useState('');

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      carregarProdutos();
    });

    return unsubscribe;
  }, [navigation]);

  const carregarProdutos = async () => {
    try {
      const lista = await buscarProdutos(userId);
      setProdutos(lista);
    } catch (err) {
      console.log("Erro ao carregar produtos:", err);
      Alert.alert("Erro", "Não foi possível carregar a lista de produtos.");
    }
  };

  const adicionarProduto = async () => {
    if (!nome || !quantidade || !preco) {
      Alert.alert("Erro", "Preencha nome, quantidade e preço.");
      return;
    }

    try {
      await inserirProduto(
        nome,
        parseInt(quantidade),
        parseFloat(preco.replace(',', '.')),
        userId
      );

      setNome('');
      setQuantidade('');
      setPreco('');

      carregarProdutos();
      Alert.alert("Sucesso", "Produto adicionado!");
    } catch (err) {
      console.error("Erro ao adicionar produto:", err);
      Alert.alert("Erro", "Não foi possível adicionar o produto.");
    }
  };

  const deletarProduto = async (id, nomeProduto) => {
    Alert.alert(
      "Confirmar Exclusão",
      `Tem certeza que deseja remover o produto: ${nomeProduto}?`,
      [
        { text: "Não" },
        {
          text: "Sim",
          onPress: async () => {
            try {
              await removerProduto(id);
              Alert.alert("Sucesso", "Produto removido.");
              carregarProdutos();
            } catch (err) {
              Alert.alert("Erro", "Falha ao remover produto.");
            }
          }
        }
      ]
    );
  };

  const renderItem = ({ item }) => (
    <View style={styles.produtoItem}>
      <View>
        <Text style={styles.produtoNome}>{item.nome}</Text>
        <Text>Quantidade: {item.quantidade}</Text>
        <Text>Preço: R$ {item.preco?.toFixed(2) || '0.00'}</Text>
      </View>
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={[styles.actionButton, styles.editButton]}
          onPress={() => navigation.navigate('CadastroProduto', {
            produto: item,
            userId: userId,
            isEditing: true
          })}
        >
          <Text style={styles.actionButtonText}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => deletarProduto(item.id, item.nome)}
        >
          <Text style={styles.actionButtonText}>Remover</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gerenciar Produtos</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nome do produto"
          value={nome}
          onChangeText={setNome}
        />
        <View style={styles.rowInputs}>
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Quantidade"
            value={quantidade}
            onChangeText={setQuantidade}
            keyboardType="numeric"
          />
          <TextInput
            style={[styles.input, styles.halfInput]}
            placeholder="Preço"
            value={preco}
            onChangeText={setPreco}
            keyboardType="numeric"
          />
        </View>
        <TouchableOpacity style={styles.button} onPress={adicionarProduto}>
          <Text style={styles.buttonText}>Adicionar Produto</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={produtos}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        style={styles.lista}
        ListEmptyComponent={() => (
          <Text style={{ textAlign: 'center', marginTop: 20 }}>Nenhum produto encontrado. Adicione um novo!</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 20, color: '#333' },
  form: { marginBottom: 20 },
  input: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  rowInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  lista: { flex: 1 },
  produtoItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  produtoNome: { fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    padding: 8,
    borderRadius: 5,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  editButton: {
    backgroundColor: '#FFA500',
  },
  deleteButton: {
    backgroundColor: '#FF3B30',
  },
});