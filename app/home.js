import { View, Text, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import { userData, transactions } from '../data/database';
import QRCode from 'react-native-qrcode-svg';

export default function HomeScreen() {
  const router = useRouter();
  const [balanceVisible, setBalanceVisible] = useState(true);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Purple Background */}
        <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.push('/settings')}>
              <Text style={styles.settingsIcon}>⚙️</Text>
            </TouchableOpacity>
            
            <View style={styles.balanceContainer}>
              <Text style={styles.balance}>
                {balanceVisible ? `${userData.balance}F` : '***F'}
              </Text>
              <TouchableOpacity onPress={() => setBalanceVisible(!balanceVisible)}>
                <Text style={styles.eyeIcon}>{balanceVisible ? '👁️' : '🔒'}</Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.accountNumber}>
              <Text style={styles.accountNumberText}>🔒 {userData.accountNumber}</Text>
            </View>
          </View>
        </SafeAreaView>

        {/* QR Code Card */}
        <View style={styles.qrCardWrapper}>
          <View style={styles.qrCard}>
            <View style={styles.qrCodeBox}>
              <QRCode
                value={`wave://pay/${userData.accountNumber}`}
                size={110}
                backgroundColor="white"
              />
              <View style={styles.scanButton}>
                <Text style={styles.scanIcon}>📷</Text>
                <Text style={styles.scanText}>Scan</Text>
              </View>
            </View>
          </View>
        </View>

        {/* White Background Section */}
        <View style={styles.contentSection}>
          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            <View style={styles.actionsRow}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/send')}
              >
                <View style={[styles.actionIcon, { backgroundColor: '#E3F2FD' }]}>
                  <Text style={styles.actionEmoji}>👤</Text>
                </View>
                <Text style={styles.actionLabel}>Send</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/payments')}
              >
                <View style={[styles.actionIcon, { backgroundColor: '#FFF3E0' }]}>
                  <Text style={styles.actionEmoji}>🎁</Text>
                </View>
                <Text style={styles.actionLabel}>Payments</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/airtime')}
              >
                <View style={[styles.actionIcon, { backgroundColor: '#E1F5FE' }]}>
                  <Text style={styles.actionEmoji}>📱</Text>
                </View>
                <Text style={styles.actionLabel}>Airtime</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/bank')}
              >
                <View style={[styles.actionIcon, { backgroundColor: '#FFEBEE' }]}>
                  <Text style={styles.actionEmoji}>🏛️</Text>
                </View>
                <Text style={styles.actionLabel}>Bank</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.actionsRow}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/rewards')}
              >
                <View style={[styles.actionIcon, { backgroundColor: '#F1F8E9' }]}>
                  <Text style={styles.actionEmoji}>🎁</Text>
                </View>
                <Text style={styles.actionLabel}>Rewards</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/vault')}
              >
                <View style={[styles.actionIcon, { backgroundColor: '#FCE4EC' }]}>
                  <Text style={styles.actionEmoji}>🔐</Text>
                </View>
                <Text style={styles.actionLabel}>Vault</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.actionButton}
                onPress={() => router.push('/transport')}
              >
                <View style={[styles.actionIcon, { backgroundColor: '#FFF8E1' }]}>
                  <Text style={styles.actionEmoji}>🚌</Text>
                </View>
                <Text style={styles.actionLabel}>Transport</Text>
              </TouchableOpacity>

              <View style={styles.actionButton} />
            </View>
          </View>

          {/* Transactions List */}
          <View style={styles.transactionsContainer}>
            {transactions.slice(0, 4).map((transaction) => (
              <View key={transaction.id} style={styles.transactionItem}>
                <View style={styles.transactionLeft}>
                  <Text style={styles.transactionDescription} numberOfLines={1}>
                    {transaction.description}
                  </Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                </View>
                <Text
                  style={[
                    styles.transactionAmount,
                    transaction.amount > 0 ? styles.amountPositive : styles.amountNegative,
                  ]}
                >
                  {transaction.amount > 0 ? '+' : ''}{transaction.amount.toFixed(0)}F
                </Text>
              </View>
            ))}
          </View>

          {/* Search Button */}
          <TouchableOpacity 
            style={styles.searchButton}
            onPress={() => router.push('/transactions')}
          >
            <Text style={styles.searchIcon}>🔍</Text>
            <Text style={styles.searchText}>Search</Text>
          </TouchableOpacity>

          <View style={{ height: 40 }} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  headerSafeArea: {
    backgroundColor: Colors.primary,
  },
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 20,
    paddingTop: 5,
    paddingBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingsIcon: {
    fontSize: 28,
  },
  balanceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  balance: {
    fontSize: 48,
    fontWeight: 'bold',
    color: Colors.white,
    letterSpacing: -1,
  },
  eyeIcon: {
    fontSize: 24,
  },
  accountNumber: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  accountNumberText: {
    fontSize: 13,
    color: Colors.white,
    fontWeight: '600',
  },
  qrCardWrapper: {
    backgroundColor: Colors.primary,
    paddingBottom: 100,
  },
  qrCard: {
    backgroundColor: Colors.accent,
    marginHorizontal: 20,
    marginTop: 15,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
  },
  qrCodeBox: {
    backgroundColor: Colors.white,
    width: 145,
    height: 145,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 12,
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
  },
  scanIcon: {
    fontSize: 14,
  },
  scanText: {
    fontSize: 13,
    color: Colors.textPrimary,
    fontWeight: '600',
  },
  penguin: {
    fontSize: 65,
  },
  contentSection: {
    backgroundColor: Colors.white,
    marginTop: -80,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingTop: 20,
    flex: 1,
  },
  actionsContainer: {
    paddingHorizontal: 20,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  actionButton: {
    alignItems: 'center',
    width: '23%',
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionEmoji: {
    fontSize: 28,
  },
  actionLabel: {
    fontSize: 12,
    color: Colors.textPrimary,
    textAlign: 'center',
    fontWeight: '500',
  },
  transactionsContainer: {
    marginTop: 15,
    paddingHorizontal: 20,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  transactionLeft: {
    flex: 1,
    paddingRight: 10,
  },
  transactionDescription: {
    fontSize: 14,
    color: '#4A4DC9',
    fontWeight: '600',
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  transactionAmount: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  amountPositive: {
    color: Colors.positive,
  },
  amountNegative: {
    color: Colors.textPrimary,
  },
  searchButton: {
    backgroundColor: '#E8E4FF',
    marginHorizontal: 100,
    marginTop: 25,
    padding: 14,
    borderRadius: 25,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  searchIcon: {
    fontSize: 18,
  },
  searchText: {
    fontSize: 15,
    color: Colors.primary,
    fontWeight: '600',
  },
});