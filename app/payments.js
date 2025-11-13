import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function PaymentsScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 1, name: 'Factures', icon: '💡', emoji: true },
    { id: 2, name: 'Restauration', icon: '🍔', emoji: true },
    { id: 3, name: 'Shopping', icon: '🛍️', emoji: true },
    { id: 4, name: 'Tourisme', icon: '🏖️', emoji: true },
  ];

  const favorites = [
    { id: 1, name: 'Rapido', logo: '🏪', color: '#FFE5E5' },
    { id: 2, name: "SEN'EAU", logo: '💧', color: '#E5F5E5' },
    { id: 3, name: 'Woyofal', logo: '☀️', color: '#FFE5E5' },
  ];

  const billers = [
    { id: 1, name: 'Aquatech', logo: '🌊', color: '#E0F7FA' },
    { id: 2, name: 'Campusen', logo: '🎓', color: '#FFF9E5' },
    { id: 3, name: 'Canal+', logo: 'C+', color: '#1F1F1F', textWhite: true },
    { id: 4, name: 'DER/FJ', logo: '🏢', color: '#E5E5E5' },
    { id: 5, name: 'Elton', logo: '⚡', color: '#E3F2FD' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payments</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name"
            placeholderTextColor="#CCC"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Categories */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
            >
              <View style={styles.categoryIcon}>
                <Text style={styles.categoryEmoji}>{category.icon}</Text>
              </View>
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Favorites Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Favoris</Text>
          
          {favorites.map((favorite) => (
            <TouchableOpacity key={favorite.id} style={styles.billerCard}>
              <View style={[styles.billerLogo, { backgroundColor: favorite.color }]}>
                <Text style={styles.logoText}>{favorite.logo}</Text>
              </View>
              <Text style={styles.billerName}>{favorite.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Factures Section */}
        <View style={[styles.section, styles.lastSection]}>
          <Text style={styles.sectionTitle}>Factures</Text>
          
          {billers.map((biller) => (
            <TouchableOpacity key={biller.id} style={styles.billerCard}>
              <View style={[styles.billerLogo, { backgroundColor: biller.color }]}>
                <Text style={[
                  styles.logoText,
                  biller.textWhite && styles.logoTextWhite
                ]}>
                  {biller.logo}
                </Text>
              </View>
              <Text style={styles.billerName}>{biller.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FAFAFA',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  content: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#000',
  },
  categoriesContainer: {
    marginBottom: 25,
  },
  categoriesContent: {
    paddingHorizontal: 15,
    gap: 15,
  },
  categoryCard: {
    alignItems: 'center',
    marginHorizontal: 10,
    width: 80,
  },
  categoryIcon: {
    width: 70,
    height: 70,
    borderRadius: 16,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  categoryEmoji: {
    fontSize: 32,
  },
  categoryName: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
  },
  section: {
    marginTop: 10,
  },
  lastSection: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginLeft: 20,
    marginBottom: 15,
  },
  billerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 12,
    paddingVertical: 16,
    paddingHorizontal: 15,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  billerLogo: {
    width: 55,
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  logoText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#000',
  },
  logoTextWhite: {
    color: '#FFF',
  },
  billerName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    flex: 1,
  },
});