import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Card, List, PaperProvider } from 'react-native-paper';

export default function IndexScreen() {
  const router = useRouter();

  return (
    <PaperProvider>
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <Text style={styles.judulUtama}>Perpustakaan SMK</Text>
          <Text style={styles.subJudul}>Sistem Manajemen Buku Digital</Text>
          <Text style={styles.author}>By Muhammad Rezky Setiansyah</Text>
          <Text style={styles.kelas}>XI RPL 1 - SMK Taruna Bhakti Depok</Text>
        </View>

        <Card style={styles.welcomeCard}>
          <Card.Content>
            <Text style={styles.welcomeText}>Selamat Datang!</Text>
            <Text style={styles.description}>
              Kelola koleksi buku perpustakaan dengan mudah dan praktis. 
              Tambah, edit, dan hapus data buku sesuai kebutuhan.
            </Text>
          </Card.Content>
        </Card>

        <View style={styles.menuContainer}>
          <Card style={styles.menuItem} onPress={() => router.push('/home')}>
            <Card.Content style={styles.menuContent}>
              <List.Icon icon="book" />
              <Text style={styles.menuText}>Daftar Buku</Text>
            </Card.Content>
          </Card>

          <Card style={styles.menuItem} onPress={() => router.push('/tambah')}>
            <Card.Content style={styles.menuContent}>
              <List.Icon icon="plus" />
              <Text style={styles.menuText}>Tambah Buku</Text>
            </Card.Content>
          </Card>

          <Card style={styles.menuItem} onPress={() => router.push('/profile')}>
            <Card.Content style={styles.menuContent}>
              <List.Icon icon="account" />
              <Text style={styles.menuText}>Profil</Text>
            </Card.Content>
          </Card>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Developed by Muhammad Rezky Setiansyah</Text>
          <Text style={styles.footerText}>XI RPL 1 - SMK Taruna Bhakti Depok</Text>
        </View>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  headerContainer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
  judulUtama: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
    textAlign: 'center',
  },
  subJudul: {
    fontSize: 16,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 4,
  },
  author: {
    fontSize: 14,
    color: '#3498db',
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  kelas: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  welcomeCard: {
    marginBottom: 30,
    elevation: 4,
    backgroundColor: 'white',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    lineHeight: 20,
  },
  menuContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  menuItem: {
    flex: 1,
    backgroundColor: 'white',
    marginHorizontal: 8,
    elevation: 3,
  },
  menuContent: {
    alignItems: 'center',
    padding: 20,
  },
  menuText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginTop: 8,
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
  },
  footerText: {
    fontSize: 12,
    color: '#95a5a6',
    marginBottom: 2,
  },
});
