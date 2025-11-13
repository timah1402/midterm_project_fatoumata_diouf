import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Dimensions, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function QRScannerScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('scan'); // 'scan' or 'card'
  const [flashEnabled, setFlashEnabled] = useState(false);

  const handleScan = () => {
    Alert.alert('QR Code Scanned', 'Processing payment...');
  };

  const handleShare = () => {
    Alert.alert('Share QR Code', 'Share your QR code with others');
  };

  const handleSave = () => {
    Alert.alert('Save QR Code', 'QR code saved to gallery');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
          <Ionicons name="close" size={28} color="#FFF" />
        </TouchableOpacity>
        {activeTab === 'scan' && (
          <TouchableOpacity 
            onPress={() => setFlashEnabled(!flashEnabled)}
            style={styles.flashButton}
          >
            <Ionicons 
              name={flashEnabled ? "flash" : "flash-off"} 
              size={28} 
              color="#FFF" 
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Camera View / QR Card View */}
      <View style={styles.cameraContainer}>
        {activeTab === 'scan' ? (
          <>
            {/* Scanner View */}
            <View style={styles.scannerView}>
              <Text style={styles.cameraPlaceholder}>📷</Text>
              <Text style={styles.cameraText}>Camera View</Text>
            </View>

            {/* Scanner Frame */}
            <View style={styles.scannerFrame}>
              <View style={styles.cornerTopLeft} />
              <View style={styles.cornerTopRight} />
              <View style={styles.cornerBottomLeft} />
              <View style={styles.cornerBottomRight} />
            </View>

            {/* Scanner Instructions */}
            <View style={styles.instructionsContainer}>
              <Text style={styles.instructionsText}>
                Scan a QR code to pay or send
              </Text>
            </View>
          </>
        ) : (
          <>
            {/* My QR Card View */}
            <View style={styles.cardView}>
              <View style={styles.qrCard}>
                {/* QR Card Header */}
                <View style={styles.qrCardHeader}>
                  <View style={styles.waveLogoContainer}>
                    <Text style={styles.waveLogo}>🐧</Text>
                  </View>
                </View>

                {/* QR Code */}
                <View style={styles.qrCodeContainer}>
                  <View style={styles.qrCode}>
                    <Text style={styles.qrCodeText}>█ █ █</Text>
                    <Text style={styles.qrCodeText}>█   █</Text>
                    <Text style={styles.qrCodeText}>█ █ █</Text>
                  </View>
                </View>

                {/* Account Info */}
                <View style={styles.accountInfo}>
                  <Text style={styles.accountNumber}>77 79 XX 03</Text>
                  <Text style={styles.accountName}>Utilisateur Wave</Text>
                </View>

                {/* Wave Penguin */}
                <View style={styles.penguinContainer}>
                  <Text style={styles.penguin}>🐧</Text>
                </View>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionButtons}>
                <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
                  <View style={styles.actionIcon}>
                    <Ionicons name="share-social" size={24} color="#06B6D4" />
                  </View>
                  <Text style={styles.actionText}>Share</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton} onPress={handleSave}>
                  <View style={styles.actionIcon}>
                    <Ionicons name="download" size={24} color="#06B6D4" />
                  </View>
                  <Text style={styles.actionText}>Save</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        )}
      </View>

      {/* Bottom Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'scan' && styles.tabActive]}
          onPress={() => setActiveTab('scan')}
        >
          <Ionicons 
            name="scan" 
            size={24} 
            color={activeTab === 'scan' ? '#333' : '#999'} 
          />
          <Text style={[styles.tabText, activeTab === 'scan' && styles.tabTextActive]}>
            Scan Code
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'card' && styles.tabActive]}
          onPress={() => setActiveTab('card')}
        >
          <Ionicons 
            name="qr-code" 
            size={24} 
            color={activeTab === 'card' ? '#333' : '#999'} 
          />
          <Text style={[styles.tabText, activeTab === 'card' && styles.tabTextActive]}>
            My Card
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  closeButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flashButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scannerView: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraPlaceholder: {
    fontSize: 80,
    marginBottom: 20,
  },
  cameraText: {
    fontSize: 18,
    color: '#666',
    fontWeight: '500',
  },
  scannerFrame: {
    width: 280,
    height: 280,
    position: 'relative',
  },
  cornerTopLeft: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 40,
    height: 40,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: '#06B6D4',
    borderTopLeftRadius: 8,
  },
  cornerTopRight: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 40,
    height: 40,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderColor: '#06B6D4',
    borderTopRightRadius: 8,
  },
  cornerBottomLeft: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 40,
    height: 40,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderColor: '#06B6D4',
    borderBottomLeftRadius: 8,
  },
  cornerBottomRight: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 40,
    height: 40,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: '#06B6D4',
    borderBottomRightRadius: 8,
  },
  instructionsContainer: {
    position: 'absolute',
    bottom: 150,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  instructionsText: {
    fontSize: 16,
    color: '#FFF',
    fontWeight: '500',
    textAlign: 'center',
  },
  cardView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingBottom: 100,
  },
  qrCard: {
    width: '100%',
    maxWidth: 350,
    aspectRatio: 1.6,
    backgroundColor: '#06B6D4',
    borderRadius: 20,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
    position: 'relative',
    overflow: 'hidden',
  },
  qrCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  waveLogoContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  waveLogo: {
    fontSize: 24,
  },
  qrCodeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrCode: {
    width: 180,
    height: 180,
    backgroundColor: '#FFF',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrCodeText: {
    fontSize: 32,
    color: '#000',
    fontWeight: 'bold',
    letterSpacing: 10,
  },
  accountInfo: {
    marginTop: 20,
    alignItems: 'center',
  },
  accountNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 4,
  },
  accountName: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  penguinContainer: {
    position: 'absolute',
    bottom: 15,
    right: 15,
  },
  penguin: {
    fontSize: 40,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 30,
    gap: 30,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  actionText: {
    fontSize: 14,
    color: '#FFF',
    fontWeight: '500',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
  },
  tabActive: {
    backgroundColor: '#FFF',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#999',
    marginLeft: 8,
  },
  tabTextActive: {
    color: '#333',
  },
});