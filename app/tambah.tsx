import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, PaperProvider, TextInput } from 'react-native-paper';

export default function TambahBukuScreen() {
  const [form, setForm] = useState({
    judul: '',
    pengarang: '',
    penerbit: '',
    tahun: '',
    isbn: '',
    kategori: '',
    stok: '',
  });

  const router = useRouter();

  const simpanBuku = async () => {
    if (!form.judul || !form.pengarang || !form.penerbit || !form.tahun || !form.stok) {
      Alert.alert('Error', 'Harap isi semua field yang wajib diisi!');
      return;
    }

    try {
      const bukuBaru = {
        id: Date.now().toString(),
        judul: form.judul,
        pengarang: form.pengarang,
        penerbit: form.penerbit,
        tahun: form.tahun,
        isbn: form.isbn || '-',
        kategori: form.kategori || 'Umum',
        stok: parseInt(form.stok) || 0,
      };

      const dataLama = await AsyncStorage.getItem('dataBuku');
      const daftarBuku = dataLama ? JSON.parse(dataLama) : [];
      daftarBuku.push(bukuBaru);

      await AsyncStorage.setItem('dataBuku', JSON.stringify(daftarBuku));
      
      Alert.alert('Berhasil', 'Buku berhasil ditambahkan!');
      router.back();
    } catch (error) {
      console.error('Gagal simpan buku:', error);
      Alert.alert('Error', 'Gagal menyimpan buku!');
    }
  };

  const updateForm = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <PaperProvider>
      <View style={styles.container}>
        <Text style={styles.header}>Tambah Buku Baru</Text>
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
                  onPress={simpanBuku}
                  style={styles.saveButton}
                  contentStyle={styles.buttonContent}
                >
                  Simpan Buku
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
  saveButton: {
    backgroundColor: '#27ae60',
  },
  cancelButton: {
    borderColor: '#e74c3c',
  },
  buttonContent: {
    paddingVertical: 8,
  },
});
