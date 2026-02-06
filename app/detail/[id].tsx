import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, Chip, PaperProvider } from 'react-native-paper';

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

export default function DetailBukuScreen() {
  const [buku, setBuku] = useState<Buku | null>(null);
  const { id } = useLocalSearchParams();
  const router = useRouter();

  useEffect(() => {
    ambilDetailBuku();
  }, [id]);

  const ambilDetailBuku = async () => {
    try {
      const data = await AsyncStorage.getItem('dataBuku');
      if (data) {
        const daftarBuku: Buku[] = JSON.parse(data);
        const bukuDetail = daftarBuku.find(b => b.id === id);
        setBuku(bukuDetail || null);
      }
    } catch (error) {
      console.error('Gagal ambil detail buku:', error);
    }
  };

  const hapusBuku = async () => {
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
              const data = await AsyncStorage.getItem('dataBuku');
              if (data) {
                const daftarBuku: Buku[] = JSON.parse(data);
                const dataBaru = daftarBuku.filter(b => b.id !== id);
                await AsyncStorage.setItem('dataBuku', JSON.stringify(dataBaru));
                Alert.alert('Berhasil', 'Buku berhasil dihapus!');
                router.back();
              }
            } catch (error) {
              console.error('Gagal hapus buku:', error);
              Alert.alert('Error', 'Gagal menghapus buku!');
            }
          }
        }
      ]
    );
  };

  if (!buku) {
    return (
      <PaperProvider>
        <View style={styles.container}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </PaperProvider>
    );
  }

  return (
    <PaperProvider>
      <View style={styles.container}>
        <Text style={styles.header}>Detail Buku</Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Card style={styles.card}>
            <Card.Content>
              <Text style={styles.judul}>{buku.judul}</Text>
              
              <View style={styles.infoContainer}>
                <Text style={styles.label}>Informasi Buku</Text>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Pengarang:</Text>
                  <Text style={styles.infoValue}>{buku.pengarang}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Penerbit:</Text>
                  <Text style={styles.infoValue}>{buku.penerbit}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>Tahun:</Text>
                  <Text style={styles.infoValue}>{buku.tahun}</Text>
                </View>
                <View style={styles.infoRow}>
                  <Text style={styles.infoLabel}>ISBN:</Text>
                  <Text style={styles.infoValue}>{buku.isbn}</Text>
                </View>
              </View>

              <View style={styles.kategoriContainer}>
                <Text style={styles.label}>Kategori</Text>
                <Chip mode="flat" style={styles.chip}>
                  {buku.kategori}
                </Chip>
              </View>

              <View style={styles.stokContainer}>
                <Text style={styles.label}>Stok Tersedia</Text>
                <View style={styles.stokBadge}>
                  <Text style={styles.stokText}>{buku.stok} eksemplar</Text>
                </View>
              </View>

              <View style={styles.buttonContainer}>
                <Button
                  mode="contained"
                  icon="pencil"
                  onPress={() => router.push(`/edit/${buku.id}`)}
                  style={styles.editButton}
                  contentStyle={styles.buttonContent}
                >
                  Edit Buku
                </Button>
                <Button
                  mode="contained"
                  icon="delete"
                  onPress={hapusBuku}
                  style={styles.hapusButton}
                  contentStyle={styles.buttonContent}
                >
                  Hapus Buku
                </Button>
                <Button
                  mode="outlined"
                  icon="arrow-left"
                  onPress={() => router.back()}
                  style={styles.backButton}
                  contentStyle={styles.buttonContent}
                >
                  Kembali
                </Button>
              </View>
            </Card.Content>
          </Card>
        </ScrollView>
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
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2c3e50',
  },
  loadingText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#7f8c8d',
  },
  card: {
    elevation: 4,
  },
  judul: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
    color: '#2c3e50',
  },
  infoContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#34495e',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
    paddingVertical: 4,
  },
  infoLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    color: '#2c3e50',
    flex: 1,
    textAlign: 'right',
  },
  kategoriContainer: {
    marginBottom: 20,
  },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: '#3498db',
  },
  stokContainer: {
    marginBottom: 24,
  },
  stokBadge: {
    backgroundColor: '#27ae60',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  stokText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  buttonContainer: {
    gap: 12,
  },
  editButton: {
    backgroundColor: '#f39c12',
  },
  hapusButton: {
    backgroundColor: '#e74c3c',
  },
  backButton: {
    borderColor: '#95a5a6',
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
