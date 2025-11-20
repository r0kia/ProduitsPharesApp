import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, ScrollView, FlatList } from 'react-native';


const produits = [
  {
    id: 1,
    titre: 'Chaussures Nike',
    prix: '799 MAD',
    description: 'Confortables pour sport et marche.',
    image: require('./assets/product.jpg'),
  },
  {
    id: 2,
    titre: 'Montre SmartWatch',
    prix: '499 MAD',
    description: 'Suivi santé + notifications.',
    image: require('./assets/product.jpg'),
  },
  {
    id: 3,
    titre: 'Sac à Dos',
    prix: '199 MAD',
    description: 'Idéal pour école & voyages.',
    image: require('./assets/product.jpg'),
  },
];


const CardProduit = ({ titre, prix, description, image }) => {
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.image} />

      <View style={styles.row}>
        <Text style={styles.titre}>{titre}</Text>
        <Text style={styles.prix}>{prix}</Text>
      </View>

      <Text style={styles.description}>{description}</Text>

      <TouchableOpacity style={styles.btn}>
        <Text style={styles.btnText}>Acheter</Text>
      </TouchableOpacity>
    </View>
  );
};

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Produits Phares</Text>

     
      <FlatList
        data={produits}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CardProduit
            titre={item.titre}
            prix={item.prix}
            description={item.description}
            image={item.image}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

// ---- STYLES CSS ----
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    padding: 15,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },

  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: '100%',
    height: 170,
    borderRadius: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  titre: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  prix: {
    fontSize: 18,
    color: '#e63946',
    fontWeight: 'bold',
  },
  description: {
    marginTop: 5,
    fontSize: 14,
    color: '#555',
  },

  btn: {
    marginTop: 10,
    backgroundColor: '#1d3557',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
