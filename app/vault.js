import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function VaultScreen() {
  const router = useRouter();

  const vaults = [
    { id: 1, name: 'Principal Vault', balance: '200,005', emoji: '🔐', bgColor: '#FFE4F0', color: '#FF6B9D', iconName: 'lock-closed' },
    { id: 2, name: 'Emergency', balance: '48,430', emoji: '⚠️', bgColor: '#D4F1F9', color: '#7DD3FC', iconName: 'warning' },
    { id: 3, name: 'Bills', balance: '175,100', emoji: '💡', bgColor: '#FFF9C4', color: '#FCD34D', iconName: 'bulb' },
    { id: 4, name: 'Dieyna', balance: '0', emoji: '💰', bgColor: '#C8E6C9', color: '#86EFAC', iconName: 'cash' },
  ];

  const totalBalance = vaults.reduce((sum, vault) => {
    return sum + parseFloat(vault.balance.replace(',', ''));
  }, 0);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={28} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => router.push('/create-vault')}
        >
          <Ionicons name="add-circle" size={20} color="#000" />
          <Text style={styles.addButtonText}>Add Vault</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Total Balance Section */}
        <View style={styles.totalSection}>
          <Text style={styles.totalLabel}>TOTAL VAULT BALANCE</Text>
          <View style={styles.totalAmountRow}>
            <Text style={styles.totalAmount}>{totalBalance.toLocaleString()}F</Text>
            <Ionicons name="eye-off-outline" size={24} color="#000" style={styles.eyeIcon} />
          </View>
        </View>

        {/* Vaults List */}
        {vaults.map((vault) => (
          <TouchableOpacity
            key={vault.id}
            style={styles.vaultCard}
            onPress={() => router.push({
              pathname: '/vault-detail',
              params: { 
                vaultName: vault.name, 
                balance: vault.balance,
                color: vault.color,
                emoji: vault.iconName
              }
            })}
          >
            <View style={[styles.vaultIconContainer, { backgroundColor: vault.bgColor }]}>
              <Text style={styles.vaultEmoji}>{vault.emoji}</Text>
            </View>
            <View style={styles.vaultContent}>
              <Text style={styles.vaultName}>{vault.name}</Text>
              <Text style={styles.vaultBalance}>{vault.balance}F</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F0F0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#F0F0F0',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8E8E8',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addButtonText: {
    marginLeft: 5,
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
  },
  content: {
    flex: 1,
    paddingTop: 20,
  },
  totalSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  totalLabel: {
    fontSize: 13,
    color: '#888',
    letterSpacing: 1,
    marginBottom: 10,
  },
  totalAmountRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  totalAmount: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#000',
  },
  eyeIcon: {
    marginLeft: 10,
  },
  vaultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 15,
    marginBottom: 15,
    padding: 20,
    borderRadius: 15,
  },
  vaultIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  vaultEmoji: {
    fontSize: 48,
  },
  vaultContent: {
    flex: 1,
    marginLeft: 20,
  },
  vaultName: {
    fontSize: 18,
    fontWeight: '500',
    color: '#000',
    marginBottom: 8,
  },
  vaultBalance: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#000',
  },
});