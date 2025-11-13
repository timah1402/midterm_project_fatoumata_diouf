import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function TransactionsScreen() {
  const navigation = useNavigation();
  const [activeFilter, setActiveFilter] = useState('all');

  const transactions = [
    {
      id: 1,
      title: 'Cadeau Wave 🎁',
      amount: '100F',
      date: '13 November 2025 at 16:40',
      type: 'credit',
    },
    {
      id: 2,
      title: 'Sent to Priscille M B 77 184 09 50',
      amount: '-305F',
      date: '13 November 2025 at 13:08',
      type: 'debit',
    },
    {
      id: 3,
      title: 'Paiement BOUTIQUE MAMADOU',
      amount: '-700F',
      date: '13 November 2025 at 12:35',
      type: 'debit',
    },
    {
      id: 4,
      title: 'Sent to Priscille M B 77 184 09 50',
      amount: '-305F',
      date: '12 November 2025 at 09:20',
      type: 'debit',
    },
    {
      id: 5,
      title: 'Transfer to Abdoul A T 77 519 89 33 reversed',
      amount: '6.060F',
      date: '12 November 2025 at 00:02',
      type: 'credit',
    },
    {
      id: 6,
      title: 'Sent to Abdoul A T 77 519 89 33',
      amount: '-6.060F',
      date: '11 November 2025 at 23:09',
      type: 'debit',
    },
    {
      id: 7,
      title: 'Transfert depuis coffre - Emergency',
      amount: '5.000F',
      date: '11 November 2025 at 23:08',
      type: 'credit',
    },
    {
      id: 8,
      title: '💳 Achat chez JetBrains Prague CZ',
      amount: '-5.969F',
      date: '11 November 2025 at 22:23',
      type: 'debit',
    },
  ];

  const filters = [
    { id: 'transfers', label: 'Transfers', icon: 'people' },
    { id: 'bills', label: 'Bills', icon: 'bulb' },
    { id: 'vault', label: 'Vault', icon: 'lock-closed' },
    { id: 'card', label: 'Card', icon: 'card' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#E5E5E5" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Transactions</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#9CA3AF" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {/* Filter Buttons */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filtersContainer}
          contentContainerStyle={styles.filtersContent}
        >
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter.id}
              style={styles.filterButton}
              onPress={() => setActiveFilter(filter.id)}
            >
              <Ionicons name={filter.icon} size={18} color="#4B5563" />
              <Text style={styles.filterText}>{filter.label}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Transactions List */}
        <View style={styles.transactionsList}>
          {transactions.map((transaction) => (
            <View key={transaction.id} style={styles.transactionCard}>
              <View style={styles.transactionInfo}>
                <Text style={styles.transactionTitle}>{transaction.title}</Text>
                <Text style={styles.transactionDate}>{transaction.date}</Text>
              </View>
              <Text style={styles.transactionAmount}>{transaction.amount}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Home Indicator */}
      <View style={styles.homeIndicator} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#E5E5E5',
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 24,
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
    marginHorizontal: 24,
    marginTop: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#000',
  },
  filtersContainer: {
    marginTop: 16,
    paddingHorizontal: 24,
  },
  filtersContent: {
    gap: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1D5DB',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 8,
  },
  filterText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#1F2937',
  },
  transactionsList: {
    marginTop: 24,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  transactionInfo: {
    flex: 1,
    marginRight: 16,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E40AF',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 13,
    color: '#9CA3AF',
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  homeIndicator: {
    width: 128,
    height: 5,
    backgroundColor: '#000',
    borderRadius: 3,
    alignSelf: 'center',
    marginBottom: 8,
  },
});