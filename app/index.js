import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import { userData } from '../data/database';

export default function PinScreen() {
  const router = useRouter();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleNumberPress = (num) => {
    if (pin.length < 4) {
      const newPin = pin + num;
      setPin(newPin);
      
      // Check PIN when 4 digits entered
      if (newPin.length === 4) {
        if (newPin === userData.pin) {
          // Correct PIN - navigate to home
          setTimeout(() => {
            router.push('/home');
          }, 200);
        } else {
          // Wrong PIN
          setError(true);
          setTimeout(() => {
            setPin('');
            setError(false);
          }, 500);
        }
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
    setError(false);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Account Number */}
      <View style={styles.accountNumber}>
        <Text style={styles.accountText}>🔒 {userData.accountNumber}</Text>
      </View>

      {/* Penguin Logo */}
      <View style={styles.logoContainer}>
        <Text style={styles.penguin}>🐧</Text>
      </View>

      {/* PIN Dots */}
      <View style={styles.dotsContainer}>
        {[0, 1, 2, 3].map((index) => (
          <View
            key={index}
            style={[
              styles.dot,
              pin.length > index && styles.dotFilled,
              error && styles.dotError,
            ]}
          />
        ))}
      </View>

      {/* Keypad */}
      <View style={styles.keypad}>
        {/* Row 1 */}
        <View style={styles.keypadRow}>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('1')}>
            <Text style={styles.keyText}>1</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('2')}>
            <Text style={styles.keyText}>2</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('3')}>
            <Text style={styles.keyText}>3</Text>
          </TouchableOpacity>
        </View>

        {/* Row 2 */}
        <View style={styles.keypadRow}>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('4')}>
            <Text style={styles.keyText}>4</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('5')}>
            <Text style={styles.keyText}>5</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('6')}>
            <Text style={styles.keyText}>6</Text>
          </TouchableOpacity>
        </View>

        {/* Row 3 */}
        <View style={styles.keypadRow}>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('7')}>
            <Text style={styles.keyText}>7</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('8')}>
            <Text style={styles.keyText}>8</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.key} onPress={() => handleNumberPress('9')}>
            <Text style={styles.keyText}>9</Text>
          </TouchableOpacity>
        </View>

        {/* Row 4 */}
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

      {/* Forgot PIN */}
      <TouchableOpacity style={styles.forgotButton}>
        <Text style={styles.forgotText}>Forgot your secret code?</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    paddingTop: 60,
  },
  accountNumber: {
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    marginBottom: 40,
  },
  accountText: {
    fontSize: 16,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  penguin: {
    fontSize: 120,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
    marginBottom: 80,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.accent,
    opacity: 0.3,
  },
  dotFilled: {
    opacity: 1,
  },
  dotError: {
    backgroundColor: Colors.error,
  },
  keypad: {
    paddingHorizontal: 20,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  key: {
    width: 100,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyText: {
    fontSize: 32,
    color: Colors.textPrimary,
    fontWeight: '300',
  },
  deleteText: {
    fontSize: 28,
    color: Colors.textPrimary,
  },
  forgotButton: {
    alignItems: 'center',
    marginTop: 30,
  },
  forgotText: {
    fontSize: 16,
    color: Colors.accent,
  },
});