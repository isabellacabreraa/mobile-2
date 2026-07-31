import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, ActivityIndicator, SafeAreaView, Image } from 'react-native';

export default function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Execute uma vez assim que o aplicativo inicia
    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            // Faz a requisição na Fake Store API
            const response = await fetch('https://fakestoreapi.com/products');
            // Converte o resultado para JSON
            const data = await response.json();
            // Atualiza o estado da lista
            setProducts(data);
        } catch (error) {
            console.error("Erro ao buscar os produtos:", error);
        } finally {
            // Remove o indicador de carregamento
            setLoading(false);
        }
    };

    // Renderiza cada item da lista (cada produto)
    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
            <View style={styles.info}>
                <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                <Text style={styles.category}>{item.category.toUpperCase()}</Text>
                <Text style={styles.price}>R$ {item.price.toFixed(2)}</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.headerTitle}>Lojinha (Fake Store API)</Text>

            {loading ? (
                <ActivityIndicator size="large" color="#ff6347" style={styles.loader} />
            ) : (
                <FlatList
                    data={products}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderItem}
                    contentContainerStyle={styles.list}
                />
            )}
        </SafeAreaView>
    );
 }

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f9f9f9',
        paddingTop: 50,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: 20,
        color: '#ff6347',
    },
    loader: {
        marginTop: 50,
    },
    list: {
        paddingHorizontal: 15,
        paddingBottom: 20,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginBottom: 15,
        flexDirection: 'row',
        padding: 15,
        // Sombra para iOS
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 6,
        // Sombra para Android
        elevation: 3,
    },
    image: {
        width: 80,
        height: 100,
        marginRight: 15,
    },
    info: {
        flex: 1,

        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 5,
    },
    category: {
        fontSize: 12,
        color: '#888',
        marginBottom: 8,
        fontWeight: '500',
    },
    price: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2e8b57',
    },
});
