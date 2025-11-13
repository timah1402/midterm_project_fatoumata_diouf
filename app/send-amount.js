import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors } from '../constants/Colors';

export default function SendAmountScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { name, phone } = params;
  
  const [amount, setAmount] = useState('');

  const handleNumberPress = (num) => {
    setAmount(amount + num);
  };

  const handleDelete = () => {
    setAmount(amount.slice(0, -1));
  };

  const calculateFee = () => {
    const amountNum = parseFloat(amount) || 0;
    const fee = amountNum * 0.01; // 1% fee
    const maxFee = 5000;
    return Math.min(fee, maxFee);
  };

  const calculateReceiveAmount = () => {
    const amountNum = parseFloat(amount) || 0;
    return amountNum - calculateFee();
  };

  const handleSend = () => {
    if (amount && parseFloat(amount) > 0) {
      // Here you would handle the actual sending logic
      alert(`Sending ${amount}F to ${name}`);
      router.back();
      router.back();
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Send Money</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Recipient Info */}
      <View style={styles.recipientSection}>
        <Text style={styles.recipientLabel}>To</Text>
        <Text style={styles.recipientName}>{name}</Text>
        <Text style={styles.recipientPhone}>{phone}</Text>
      </View>

      {/* Amount Input */}
      <View style={styles.amountSection}>
        <Text style={styles.amountLabel}>Send Amount</Text>
        <View style={styles.amountDisplay}>
          <Text style={styles.amountText}>{amount || '0'}</Text>
          <Text style={styles.currencyText}>F</Text>
        </View>
      </View>

      {/* Receive Amount */}
      <View style={styles.receiveSection}>
        <Text style={styles.receiveLabel}>Receive Amount</Text>
        <Text style={styles.receiveAmount}>
          {calculateReceiveAmount().toFixed(0)}F
        </Text>
      </View>

      {/* Fee Info */}
      <View style={styles.feeSection}>
        <Text style={styles.feeText}>Frais Wave = 1%</Text>
        <Text style={styles.feeText}>Frais maximum: 5.000F</Text>
      </View>

      <View style={{ flex: 1 }} />

      {/* Send Button */}
      <TouchableOpacity 
        style={[styles.sendButton, !amount && styles.sendButtonDisabled]}
        onPress={handleSend}
        disabled={!amount}
      >
        <Text style={styles.sendButtonText}>Send</Text>
      </TouchableOpacity>

      {/* Keypad */}
      <View style={styles.keypad}>
        <View style={styles.keypadRow}>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('1')}>
            <Text style={styles.keyText}>1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('2')}>
            <Text style={styles.keyText}>2</Text>
            <Text style={styles.keySubText}>ABC</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('3')}>
            <Text style={styles.keyText}>3</Text>
            <Text style={styles.keySubText}>DEF</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.keypadRow}>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('4')}>
            <Text style={styles.keyText}>4</Text>
            <Text style={styles.keySubText}>GHI</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('5')}>
            <Text style={styles.keyText}>5</Text>
            <Text style={styles.keySubText}>JKL</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('6')}>
            <Text style={styles.keyText}>6</Text>
            <Text style={styles.keySubText}>MNO</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.keypadRow}>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('7')}>
            <Text style={styles.keyText}>7</Text>
            <Text style={styles.keySubText}>PQRS</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('8')}>
            <Text style={styles.keyText}>8</Text>
            <Text style={styles.keySubText}>TUV</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('9')}>
            <Text style={styles.keyText}>9</Text>
            <Text style={styles.keySubText}>WXYZ</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.keypadRow}>
          <View style={styles.key} />
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('0')}>
            <Text style={styles.keyText}>0</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={handleDelete}>
            <Text style={styles.deleteText}>⌫</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    fontSize: 28,
    color: Colors.textPrimary,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  recipientSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  recipientLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  recipientName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  recipientPhone: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  amountSection: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  amountLabel: {
    fontSize: 14,
    color: Colors.accent,
    marginBottom: 10,
    fontWeight: '500',
  },
  amountDisplay: {
    flexDirection: 'row',
    alignItems: 'baseline',
    borderBottomWidth: 2,
    borderBottomColor: Colors.accent,
    paddingBottom: 10,
  },
  amountText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  currencyText: {
    fontSize: 24,
    color: Colors.textSecondary,
    marginLeft: 5,
  },
  receiveSection: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  receiveLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 5,
  },
  receiveAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  feeSection: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  feeText: {
    fontSize: 12,
    color: Colors.accent,
    marginBottom: 3,
  },
  sendButton: {
    backgroundColor: Colors.buttonPrimary,
    marginHorizontal: 20,
    marginVertical: 20,
    padding: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: Colors.buttonDisabled,
  },
  sendButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.white,
  },
  keypad: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  key: {
    width: '30%',
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 10,
  },
  keyText: {
    fontSize: 24,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  keySubText: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  deleteText: {
    fontSize: 24,
    color: Colors.textPrimary,
  },
});