import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Avatar, Card, List, PaperProvider } from 'react-native-paper';

export default function ProfileScreen() {
  const router = useRouter();

  const menuItems = [
    {
      icon: 'book',
      title: 'Total Buku',
      description: 'Kelola koleksi buku perpustakaan',
      onPress: () => router.push('/home'),
    },
    {
      icon: 'chart-bar',
      title: 'Statistik',
      description: 'Lihat statistik perpustakaan',
      onPress: () => {},
    },
    {
      icon: 'cog',
      title: 'Pengaturan',
      description: 'Atur preferensi aplikasi',
      onPress: () => {},
    },
    {
      icon: 'information',
      title: 'Tentang',
      description: 'Informasi aplikasi',
      onPress: () => {},
    },
  ];

  return (
    <PaperProvider>
      <View style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.headerContainer}>
            <Avatar.Image
              size={100}
              source={{ uri: 'https://via.placeholder.com/100' }}
              style={styles.avatar}
            />
            <Text style={styles.name}>Admin Perpustakaan</Text>
            <Text style={styles.email}>admin@perpus-smk.sch.id</Text>
            <Text style={styles.role}>Petugas Perpustakaan</Text>
          </View>

          <Card style={styles.menuCard}>
            <Card.Content>
              <Text style={styles.menuTitle}>Menu Utama</Text>
              {menuItems.map((item, index) => (
                <List.Item
                  key={index}
                  title={item.title}
                  description={item.description}
                  left={(props) => <List.Icon {...props} icon={item.icon} />}
                  right={(props) => <List.Icon {...props} icon="chevron-right" />}
                  onPress={item.onPress}
                  style={styles.menuItem}
                />
              ))}
            </Card.Content>
          </Card>

          <Card style={styles.infoCard}>
            <Card.Content>
              <Text style={styles.infoTitle}>Informasi Aplikasi</Text>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Versi:</Text>
                <Text style={styles.infoValue}>1.0.0</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Developer:</Text>
                <Text style={styles.infoValue}>Muhammad Rezky Setiansyah</Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Tahun:</Text>
                <Text style={styles.infoValue}>2026</Text>
              </View>
            </Card.Content>
          </Card>

          <View style={styles.footer}>
            <Text style={styles.footerText}>© 2026 - Muhammad Rezky Setiansyah</Text>
            <Text style={styles.footerText}>XI RPL 1 - SMK Taruna Bhakti Depok</Text>
          </View>
        </ScrollView>
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  headerContainer: {
    backgroundColor: '#3498db',
    alignItems: 'center',
    paddingVertical: 40,
    paddingHorizontal: 16,
  },
  avatar: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  role: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    fontStyle: 'italic',
  },
  menuCard: {
    margin: 16,
    elevation: 4,
  },
  menuTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#2c3e50',
  },
  menuItem: {
    paddingVertical: 4,
  },
  infoCard: {
    margin: 16,
    marginTop: 0,
    elevation: 4,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#2c3e50',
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
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#95a5a6',
    marginBottom: 2,
  },
  homeButton: {
    margin: 16,
    backgroundColor: '#27ae60',
  },
  buttonContent: {
    paddingVertical: 12,
  },
});
