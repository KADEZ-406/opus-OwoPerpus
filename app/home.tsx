import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Card, FAB, PaperProvider, Searchbar } from 'react-native-paper';

interface Buku {
  id: string;
  judul: string;
  pengarang: string;
  penerbit: string;
  tahun: string;
  isbn: string;
  kategori: string;
  stok: number;
}

export default function HomeScreen() {
  const [daftarBuku, setDaftarBuku] = useState<Buku[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    ambilDataBuku();
  }, []);

  const ambilDataBuku = async () => {
    try {
      const data = await AsyncStorage.getItem('dataBuku');
      if (data) {
        setDaftarBuku(JSON.parse(data));
      }
    } catch (error) {
      console.error('Gagal ambil data:', error);
    }
  };

  const hapusBuku = async (id: string) => {
    Alert.alert(
      'Hapus Buku',
      'Apakah kamu yakin mau hapus buku ini?',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Hapus',
          style: 'destructive',
          onPress: async () => {
            try {
              const dataBaru = daftarBuku.filter(buku => buku.id !== id);
              await AsyncStorage.setItem('dataBuku', JSON.stringify(dataBaru));
              setDaftarBuku(dataBaru);
            } catch (error) {
              console.error('Gagal hapus buku:', error);
            }
          }
        }
      ]
    );
  };

  const filteredBuku = daftarBuku.filter(buku =>
    buku.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
    buku.pengarang.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderItem = ({ item }: { item: Buku }) => (
    <Card style={styles.card}>
      <Card.Content>
        <Text style={styles.judul}>{item.judul}</Text>
        <Text style={styles.info}>Penulis: {item.pengarang}</Text>
        <Text style={styles.info}>Penerbit: {item.penerbit}</Text>
        <Text style={styles.info}>Tahun: {item.tahun}</Text>
        <Text style={styles.info}>Stok: {item.stok}</Text>
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.detailButton]}
            onPress={() => router.push(`/detail/${item.id}`)}
          >
            <Text style={styles.buttonText}>Detail</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.editButton]}
            onPress={() => router.push(`/edit/${item.id}`)}
          >
            <Text style={styles.buttonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.hapusButton]}
            onPress={() => hapusBuku(item.id)}
          >
            <Text style={styles.buttonText}>Hapus</Text>
          </TouchableOpacity>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <PaperProvider>
      <View style={styles.container}>
        <Text style={styles.header}>Perpustakaan SMK</Text>
        <Searchbar
          placeholder="Cari buku..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.search}
        />
        <FlatList
          data={filteredBuku}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
        />
        <FAB
          style={styles.fab}
          icon="plus"
          onPress={() => router.push('/tambah')}
          label="Tambah Buku"
        />
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2c3e50',
  },
  search: {
    marginBottom: 16,
  },
  list: {
    paddingBottom: 80,
  },
  card: {
    marginBottom: 12,
    elevation: 4,
  },
  judul: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#2c3e50',
  },
  info: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  detailButton: {
    backgroundColor: '#3498db',
  },
  editButton: {
    backgroundColor: '#f39c12',
  },
  hapusButton: {
    backgroundColor: '#e74c3c',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: '#27ae60',
  },
});
