import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import axios from 'axios';

const API_BASE = 'http://10.0.2.2:5000/api/v1'; // 10.0.2.2 for Android Emulator, localhost for iOS

export default function App() {
  const [pujas, setPujas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API_BASE}/pujas`)
      .then((res) => setPujas(res.data.data))
      .catch((err) => Alert.alert('Network Error', 'Ensure backend server is running.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>YatraPuja</Text>
        <Text style={styles.subtitle}>Book Authentic Pujas Across India</Text>
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#b45309" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={pujas}
          keyExtractor={(item: any) => item.id}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.pujaCategory}>{item.category}</Text>
              <Text style={styles.pujaName}>{item.name}</Text>
              <Text style={styles.pujaPrice}>Starting at ₹{item.basePrice}</Text>
              <TouchableOpacity
                style={styles.bookButton}
                onPress={() => Alert.alert('Quick Booking', `Initiating booking for ${item.name}`)}
              >
                <Text style={styles.bookButtonText}>Book Ceremony</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f4' },
  header: { padding: 20, backgroundColor: '#b45309' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 13, color: '#fef3c7', marginTop: 2 },
  card: { backgroundColor: '#fff', padding: 16, borderRadius: 12, marginBottom: 16, borderWidth: 1, borderColor: '#e7e5e4' },
  pujaCategory: { fontSize: 11, fontWeight: '700', color: '#b45309', textTransform: 'uppercase' },
  pujaName: { fontSize: 18, fontWeight: 'bold', color: '#1c1917', marginVertical: 4 },
  pujaPrice: { fontSize: 16, fontWeight: '800', color: '#78350f', marginBottom: 12 },
  bookButton: { backgroundColor: '#b45309', paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  bookButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
});