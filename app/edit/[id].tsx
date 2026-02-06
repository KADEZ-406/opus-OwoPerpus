import AsyncStorage from '@react-native-async-storage/async-storage';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, PaperProvider, TextInput } from 'react-native-paper';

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

export default function EditBukuScreen() {
  const [form, setForm] = useState({
    judul: '',
    pengarang: '',
    penerbit: '',
    tahun: '',
    isbn: '',
    kategori: '',
    stok: '',
  });
  
  const { id } = useLocalSearchParams();
  const router = useRouter();

  useEffect(() => {
    ambilDataBuku();
  }, [id]);

  const ambilDataBuku = async () => {
    try {
      const data = await AsyncStorage.getItem('dataBuku');
      if (data) {
        const daftarBuku: Buku[] = JSON.parse(data);
        const buku = daftarBuku.find(b => b.id === id);
        if (buku) {
          setForm({
            judul: buku.judul,
            pengarang: buku.pengarang,
            penerbit: buku.penerbit,
            tahun: buku.tahun,
            isbn: buku.isbn,
            kategori: buku.kategori,
            stok: buku.stok.toString(),
          });
        }
      }
    } catch (error) {
      console.error('Gagal ambil data buku:', error);
    }
  };

  const updateBuku = async () => {
    if (!form.judul || !form.pengarang || !form.penerbit || !form.tahun || !form.stok) {
      Alert.alert('Error', 'Harap isi semua field yang wajib diisi!');
      return;
    }

    try {
      const data = await AsyncStorage.getItem('dataBuku');
      if (data) {
        const daftarBuku: Buku[] = JSON.parse(data);
        const index = daftarBuku.findIndex(b => b.id === id);
        
        if (index !== -1) {
          daftarBuku[index] = {
            id: id as string,
            judul: form.judul,
            pengarang: form.pengarang,
            penerbit: form.penerbit,
            tahun: form.tahun,
            isbn: form.isbn || '-',
            kategori: form.kategori || 'Umum',
            stok: parseInt(form.stok) || 0,
          };

          await AsyncStorage.setItem('dataBuku', JSON.stringify(daftarBuku));
          Alert.alert('Berhasil', 'Data buku berhasil diupdate!');
          router.back();
        }
      }
    } catch (error) {
      console.error('Gagal update buku:', error);
      Alert.alert('Error', 'Gagal mengupdate buku!');
    }
  };

  const updateForm = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <PaperProvider>
      <View style={styles.container}>
        <Text style={styles.header}>Edit Data Buku</Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Card style={styles.card}>
            <Card.Content>
              <TextInput
                label="Judul Buku *"
                value={form.judul}
                onChangeText={(text) => updateForm('judul', text)}
                style={styles.input}
                mode="outlined"
              />
              <TextInput
                label="Pengarang *"
                value={form.pengarang}
                onChangeText={(text) => updateForm('pengarang', text)}
                style={styles.input}
                mode="outlined"
              />
              <TextInput
                label="Penerbit *"
                value={form.penerbit}
                onChangeText={(text) => updateForm('penerbit', text)}
                style={styles.input}
                mode="outlined"
              />
              <TextInput
                label="Tahun Terbit *"
                value={form.tahun}
                onChangeText={(text) => updateForm('tahun', text)}
                style={styles.input}
                mode="outlined"
                keyboardType="numeric"
                maxLength={4}
              />
              <TextInput
                label="ISBN"
                value={form.isbn}
                onChangeText={(text) => updateForm('isbn', text)}
                style={styles.input}
                mode="outlined"
              />
              <TextInput
                label="Kategori"
                value={form.kategori}
                onChangeText={(text) => updateForm('kategori', text)}
                style={styles.input}
                mode="outlined"
              />
              <TextInput
                label="Stok *"
                value={form.stok}
                onChangeText={(text) => updateForm('stok', text)}
                style={styles.input}
                mode="outlined"
                keyboardType="numeric"
              />
              <View style={styles.buttonContainer}>
                <Button
                  mode="contained"
                  onPress={updateBuku}
                  style={styles.updateButton}
                  contentStyle={styles.buttonContent}
                >
                  Update Buku
                </Button>
                <Button
                  mode="outlined"
                  onPress={() => router.back()}
                  style={styles.cancelButton}
                  contentStyle={styles.buttonContent}
                >
                  Batal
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
  card: {
    elevation: 4,
  },
  input: {
    marginBottom: 16,
  },
  buttonContainer: {
    marginTop: 20,
    gap: 12,
  },
  updateButton: {
    backgroundColor: '#3498db',
  },
  cancelButton: {
    borderColor: '#e74c3c',
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
