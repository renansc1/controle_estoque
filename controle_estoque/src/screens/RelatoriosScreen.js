import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import { calcularValorTotalEstoque, calcularTotalUnidades } from '../database/database';

export default function RelatoriosScreen({ navigation, route }) {
    const { userId } = route.params;
    const [valorTotal, setValorTotal] = useState(0);
    const [unidadesTotal, setUnidadesTotal] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        carregarRelatorios();
    }, []);

    const carregarRelatorios = async () => {
        setIsLoading(true);
        try {
            const valor = await calcularValorTotalEstoque(userId);
            setValorTotal(valor);

            const unidades = await calcularTotalUnidades(userId);
            setUnidadesTotal(unidades);

        } catch (err) {
            console.error("Erro ao carregar relatórios:", err);
            Alert.alert("Erro", "Não foi possível carregar os dados dos relatórios.");
        } finally {
            setIsLoading(false);
        }
    };

    const formatarMoeda = (valor) => {
        return `R$ ${parseFloat(valor).toFixed(2).replace('.', ',').replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')}`;
    };

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Carregando Relatórios...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Relatórios Financeiros</Text>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Valor Total do Estoque</Text>
                <Text style={styles.cardValue}>{formatarMoeda(valorTotal)}</Text>
                <Text style={styles.cardDescription}>Valor total de (Preço x Quantidade) de todos os seus produtos.</Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Unidades Totais em Estoque</Text>
                <Text style={styles.cardValue}>{unidadesTotal}</Text>
                <Text style={styles.cardDescription}>Soma total de todas as unidades de produtos cadastradas.</Text>
            </View>

            <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                <Text style={styles.backButtonText}>Voltar para o Dashboard</Text>
            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    loadingText: {
        fontSize: 18,
        color: '#333',
    },
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
        color: '#333',
    },
    card: {
        backgroundColor: 'white',
        padding: 20,
        borderRadius: 10,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#007AFF',
        marginBottom: 5,
    },
    cardValue: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    cardDescription: {
        fontSize: 12,
        color: '#666',
    },
    backButton: {
        marginTop: 30,
        padding: 15,
        backgroundColor: '#555',
        borderRadius: 10,
        alignItems: 'center',
    },
    backButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});