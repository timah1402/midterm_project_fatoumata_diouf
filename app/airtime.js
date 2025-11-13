import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function BuyAirtimeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const favorites = [
    { id: 1, name: 'Moi❤️ Fatima Diouf', phone: '77 795 18 03', operator: 'orange' },
  ];

  const contacts = [
    { id: 1, name: '. bestooooooo ❤', phone: '77 479 54 77', operator: 'orange' },
    { id: 2, name: '.moussa Diagne', phone: '76 387 50 65', operator: 'yas' },
    { id: 3, name: '761368190 Mouhamed Fall Daust', phone: '76 136 81 90', operator: 'yas' },
    { id: 4, name: '762148897 Hallarou', phone: '76 214 88 97', operator: 'yas' },
    { id: 5, name: '779521812 Maitre Nageur', phone: '77 952 18 12', operator: 'orange' },
    { id: 6, name: '782932758 Abdou Dieng Daust', phone: '78 293 27 58', operator: 'orange' },
    { id: 7, name: '785282819 Livreur Saly Mountakha', phone: '78 528 28 19', operator: 'orange' },
    { id: 8, name: '@R@M€❤️', phone: '77 XXX XX XX', operator: 'orange' },
  ];

  const getOperatorIcon = (operator) => {
    const icons = {
      orange: { bg: '#FF6B00', text: 'orange' },
      yas: { bg: '#003DA5', text: 'yas' },
    };
    return icons[operator] || icons.orange;
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.phone.includes(searchQuery)
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Buy Airtime</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Input */}
        <View style={styles.searchSection}>
          <TextInput
            style={styles.searchInput}
            placeholder="To"
            placeholderTextColor="#C7C7CC"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Buy for New Number */}
        <TouchableOpacity style={styles.newNumberCard}>
          <View style={styles.plusIcon}>
            <Ionicons name="add" size={32} color="#FFF" />
          </View>
          <Text style={styles.newNumberText}>Buy airtime for a new number</Text>
        </TouchableOpacity>

        {/* Favorites Section */}
        {favorites.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Favorites</Text>
            {favorites.map((contact) => {
              const operatorStyle = getOperatorIcon(contact.operator);
              return (
                <TouchableOpacity key={contact.id} style={styles.contactCard}>
                  <View style={[styles.operatorBadge, { backgroundColor: operatorStyle.bg }]}>
                    <Text style={styles.operatorText}>{operatorStyle.text}</Text>
                  </View>
                  <View style={styles.contactInfo}>
                    <Text style={styles.contactName}>{contact.name}</Text>
                    <Text style={styles.contactPhone}>{contact.phone}</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* Contacts Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contacts</Text>
          {filteredContacts.map((contact) => {
            const operatorStyle = getOperatorIcon(contact.operator);
            return (
              <TouchableOpacity key={contact.id} style={styles.contactCard}>
                <View style={[styles.operatorBadge, { backgroundColor: operatorStyle.bg }]}>
                  <Text style={styles.operatorText}>{operatorStyle.text}</Text>
                </View>
                <View style={styles.contactInfo}>
                  <Text style={styles.contactName}>{contact.name}</Text>
                  <Text style={styles.contactPhone}>{contact.phone}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFF',
    borderBottomWidth: 0.5,
    borderBottomColor: '#C6C6C8',
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
  },
  placeholder: {
    width: 44,
  },
  content: {
    flex: 1,
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#FFF',
    borderBottomWidth: 0.5,
    borderBottomColor: '#C6C6C8',
  },
  searchInput: {
    fontSize: 17,
    color: '#000',
    paddingVertical: 8,
  },
  newNumberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#C6C6C8',
    marginBottom: 35,
  },
  plusIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#06B6D4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  newNumberText: {
    fontSize: 17,
    color: '#000',
    flex: 1,
  },
  section: {
    marginBottom: 35,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#C6C6C8',
  },
  operatorBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  operatorText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFF',
    textTransform: 'lowercase',
  },
  contactInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  contactName: {
    fontSize: 17,
    fontWeight: '400',
    color: '#000',
    marginBottom: 2,
  },
  contactPhone: {
    fontSize: 15,
    color: '#8E8E93',
  },
  bottomPadding: {
    height: 40,
  },
});