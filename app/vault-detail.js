import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function VaultDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { vaultName, balance, color, emoji } = params;

  const [showBalance, setShowBalance] = useState(true);

  const transactions = [
    { id: 1, type: 'in', description: 'Transfert vers coffre', date: '2 Nov 2025', time: '19:24', amount: '200.000' },
    { id: 2, type: 'out', description: 'Transfert depuis coffre', date: '21 Oct 2025', time: '09:56', amount: '-300.000' },
    { id: 3, type: 'out', description: 'Transfert depuis coffre', date: '2 Oct 2025', time: '18:30', amount: '-1.000' },
    { id: 4, type: 'in', description: 'Transfert vers coffre', date: '2 Oct 2025', time: '18:30', amount: '17.650' },
    { id: 5, type: 'in', description: 'Transfert vers coffre', date: '2 Oct 2025', time: '18:29', amount: '88.000' },
    { id: 6, type: 'out', description: 'Transfert depuis coffre', date: '2 Oct 2025', time: '16:57', amount: '-8.000' },
    { id: 7, type: 'in', description: 'Transfert vers coffre', date: '2 Oct 2025', time: '00:44', amount: '37.500' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={32} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Vault Header with Icon and Name */}
        <View style={styles.vaultHeader}>
          <View style={styles.vaultIconContainer}>
            <Ionicons name="briefcase" size={24} color="#FFF" />
          </View>
          <Text style={styles.vaultTitle}>VAULT</Text>
        </View>

        {/* Balance Display */}
        <View style={styles.balanceContainer}>
          <Text style={styles.balanceAmount}>
            {showBalance ? '200.005' : '•••.•••'}
            <Text style={styles.currencySymbol}>F</Text>
          </Text>
          <TouchableOpacity 
            onPress={() => setShowBalance(!showBalance)}
            style={styles.eyeIcon}
          >
            <Ionicons 
              name={showBalance ? "eye-outline" : "eye-off-outline"} 
              size={24} 
              color="#333" 
            />
          </TouchableOpacity>
        </View>
        
        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="add-circle" size={28} color="#FFF" />
            <Text style={styles.actionText}>Transfer in</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="remove-circle" size={28} color="#FFF" />
            <Text style={styles.actionText}>Transfer out</Text>
          </TouchableOpacity>
        </View>

        {/* Lock Vault Section */}
        <View style={styles.lockSection}>
          <Ionicons name="lock-closed" size={28} color="#333" />
          <Text style={styles.lockText}>Lock your Vault</Text>
        </View>

        {/* Transactions List */}
        <View style={styles.transactionsSection}>
          {transactions.map((transaction) => (
            <View key={transaction.id} style={styles.transactionCard}>
              <View style={[
                styles.transactionIcon,
                { backgroundColor: transaction.type === 'in' ? '#FFE4F0' : '#F0F0F0' }
              ]}>
                <Ionicons 
                  name={transaction.type === 'in' ? 'add' : 'remove'} 
                  size={24} 
                  color={transaction.type === 'in' ? '#FF1493' : '#999'} 
                />
              </View>
              
              <View style={styles.transactionInfo}>
                <Text style={styles.transactionDescription}>
                  {transaction.description}
                </Text>
                <Text style={styles.transactionDate}>
                  {transaction.date} at {transaction.time}
                </Text>
              </View>
              
              <Text style={[
                styles.transactionAmount,
                { color: transaction.type === 'in' ? '#333' : '#333' }
              ]}>
                {transaction.amount}F
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
  },
  vaultHeader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  vaultIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#FF1493',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  vaultTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333',
    letterSpacing: 1,
  },
  balanceContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  balanceAmount: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#000',
    marginRight: 12,
  },
  currencySymbol: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#000',
  },
  eyeIcon: {
    padding: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 15,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00BCD4',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 30,
    gap: 10,
  },
  actionText: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '600',
  },
  lockSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  lockText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#333',
    marginLeft: 15,
  },
  transactionsSection: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 10,
  },
  transactionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 14,
    color: '#999',
  },
  transactionAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
});