import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Modal, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function TransportScreen() {
  const router = useRouter();
  const [showProviderModal, setShowProviderModal] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState('SunuBRT');
  const [selectedDeparture, setSelectedDeparture] = useState('');
  const [selectedArrival, setSelectedArrival] = useState('');
  const [showDepartureModal, setShowDepartureModal] = useState(false);
  const [showArrivalModal, setShowArrivalModal] = useState(false);

  const providers = [
    { id: 1, name: 'SunuBRT', logo: 'SUNUBRT', color: '#D5F5E3' },
    { id: 2, name: 'TER', logo: 'TER', color: '#D6EAF8' },
  ];

  const stations = [
    'Petersen',
    'Liberté 6',
    'Place de l\'Obélisque',
    'Centenaire',
    'Lat Dior',
    'Terminus Parcelles Assainies',
    'Keur Massar',
    'Guédiawaye',
    'Thiaroye',
    'Rufisque',
    'Dial Diop',
    'Police des Parcelles',
  ];

  const frequentRoutes = [
    { id: 1, departure: 'Petersen', arrival: 'Guédiawaye', date: '10 Nov 2025' },
    { id: 2, departure: 'Liberté 6', arrival: 'Terminus Parcelles', date: '08 Nov 2025' },
  ];

  const handleProviderChange = (provider) => {
    setSelectedProvider(provider.name);
    setShowProviderModal(false);
    setSelectedDeparture('');
    setSelectedArrival('');
  };

  const handleBuyTicket = () => {
    if (!selectedDeparture || !selectedArrival) {
      Alert.alert('Incomplete', 'Please select both departure and arrival stations');
      return;
    }

    if (selectedDeparture === selectedArrival) {
      Alert.alert('Invalid Route', 'Departure and arrival stations must be different');
      return;
    }

    Alert.alert(
      'Confirm Purchase',
      `Buy ticket from ${selectedDeparture} to ${selectedArrival} via ${selectedProvider}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Buy',
          onPress: () => {
            Alert.alert('Success!', 'Your ticket has been purchased successfully');
            setSelectedDeparture('');
            setSelectedArrival('');
          },
        },
      ]
    );
  };

  const handleFrequentRoute = (route) => {
    setSelectedDeparture(route.departure);
    setSelectedArrival(route.arrival);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Buy ticket</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Provider Selection Card */}
        <View style={styles.providerCard}>
          <View style={styles.providerInfo}>
            <View style={[styles.providerIcon, { backgroundColor: selectedProvider === 'SunuBRT' ? '#D5F5E3' : '#D6EAF8' }]}>
              <Text style={styles.providerLogoText}>
                {selectedProvider === 'SunuBRT' ? 'SUNUBRT' : 'TER'}
              </Text>
            </View>
            <Text style={styles.providerName}>{selectedProvider}</Text>
          </View>
          <TouchableOpacity
            style={styles.changeButton}
            onPress={() => setShowProviderModal(true)}
          >
            <Text style={styles.changeButtonText}>Change</Text>
          </TouchableOpacity>
        </View>

        {/* Ticket Selection Form */}
        <View style={styles.ticketForm}>
          {/* Departure Selection */}
          <TouchableOpacity
            style={styles.stationSelector}
            onPress={() => setShowDepartureModal(true)}
          >
            <Text style={selectedDeparture ? styles.stationSelected : styles.stationPlaceholder}>
              {selectedDeparture || 'Select departure'}
            </Text>
            <Text style={styles.chevronDown}>▼</Text>
          </TouchableOpacity>

          {/* Divider with Arrow */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <View style={styles.arrowIconContainer}>
              <Text style={styles.arrowIcon}>⇅</Text>
            </View>
            <View style={styles.dividerLine} />
          </View>

          {/* Arrival Selection */}
          <TouchableOpacity
            style={styles.stationSelector}
            onPress={() => setShowArrivalModal(true)}
          >
            <Text style={selectedArrival ? styles.stationSelected : styles.stationPlaceholder}>
              {selectedArrival || 'Select arrival'}
            </Text>
            <Text style={styles.chevronDown}>▼</Text>
          </TouchableOpacity>
        </View>

        {/* Information Messages */}
        <View style={styles.infoSection}>
          <Text style={styles.infoText}>Les tickets sont valables une heure.</Text>
          <Text style={styles.infoText}>
            Achetez votre ticket quand vous êtes prêt à partir.
          </Text>
          {selectedProvider === 'SunuBRT' && (
            <Text style={styles.infoText}>
              Les stations Dial Diop et Police des Parcelles sont temporairement fermées pour travaux.
            </Text>
          )}
        </View>

        {/* Buy Ticket Button */}
        <TouchableOpacity
          style={[
            styles.buyButton,
            (!selectedDeparture || !selectedArrival) && styles.buyButtonDisabled,
          ]}
          onPress={handleBuyTicket}
          disabled={!selectedDeparture || !selectedArrival}
        >
          <Text style={styles.buyButtonText}>Buy ticket</Text>
        </TouchableOpacity>

        {/* Buy Again Section */}
        <View style={styles.buyAgainSection}>
          <Text style={styles.sectionTitle}>Buy again</Text>
          
          {frequentRoutes.length > 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>♡</Text>
              <Text style={styles.emptyStateText}>
                Frequent routes will appear here. Tap "Départ" to get started.
              </Text>
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateIcon}>♡</Text>
              <Text style={styles.emptyStateText}>
                Frequent routes will appear here. Tap "Départ" to get started.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Provider Modal */}
      <Modal
        visible={showProviderModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowProviderModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Provider</Text>
              <TouchableOpacity onPress={() => setShowProviderModal(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            
            {providers.map((provider) => (
              <TouchableOpacity
                key={provider.id}
                style={styles.providerOption}
                onPress={() => handleProviderChange(provider)}
              >
                <View style={[styles.providerOptionIcon, { backgroundColor: provider.color }]}>
                  <Text style={styles.providerOptionLogoText}>{provider.logo}</Text>
                </View>
                <Text style={styles.providerOptionText}>{provider.name}</Text>
                {selectedProvider === provider.name && (
                  <Text style={styles.checkmark}>✓</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>

      {/* Departure Station Modal */}
      <Modal
        visible={showDepartureModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDepartureModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Departure</Text>
              <TouchableOpacity onPress={() => setShowDepartureModal(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView>
              {stations.map((station, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.stationOption}
                  onPress={() => {
                    setSelectedDeparture(station);
                    setShowDepartureModal(false);
                  }}
                >
                  <Text style={styles.stationOptionText}>{station}</Text>
                  {selectedDeparture === station && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Arrival Station Modal */}
      <Modal
        visible={showArrivalModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowArrivalModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Arrival</Text>
              <TouchableOpacity onPress={() => setShowArrivalModal(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView>
              {stations.map((station, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.stationOption}
                  onPress={() => {
                    setSelectedArrival(station);
                    setShowArrivalModal(false);
                  }}
                >
                  <Text style={styles.stationOptionText}>{station}</Text>
                  {selectedArrival === station && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  backButtonText: {
    fontSize: 28,
    color: '#000',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#000',
  },
  providerCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 15,
  },
  providerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  providerIcon: {
    width: 70,
    height: 70,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  providerLogoText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2C3E50',
    textAlign: 'center',
  },
  providerName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  changeButton: {
    backgroundColor: '#D6EAF8',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 20,
  },
  changeButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#3498DB',
  },
  ticketForm: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    padding: 25,
    borderRadius: 15,
    marginBottom: 25,
  },
  stationSelector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  stationPlaceholder: {
    fontSize: 16,
    color: '#BDBDBD',
  },
  stationSelected: {
    fontSize: 16,
    color: '#000',
    fontWeight: '400',
  },
  chevronDown: {
    fontSize: 14,
    color: '#BDBDBD',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  arrowIconContainer: {
    marginHorizontal: 15,
  },
  arrowIcon: {
    fontSize: 24,
    color: '#3498DB',
  },
  infoSection: {
    marginHorizontal: 20,
    marginBottom: 25,
  },
  infoText: {
    fontSize: 14,
    color: '#3498DB',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 8,
  },
  buyButton: {
    backgroundColor: '#81D4FA',
    marginHorizontal: 20,
    marginBottom: 30,
    paddingVertical: 20,
    borderRadius: 35,
    alignItems: 'center',
  },
  buyButtonDisabled: {
    backgroundColor: '#E0E0E0',
  },
  buyButtonText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#FFF',
  },
  buyAgainSection: {
    marginHorizontal: 20,
    marginBottom: 40,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF',
    padding: 50,
    borderRadius: 15,
  },
  emptyStateIcon: {
    fontSize: 50,
    color: '#D5D5D5',
    marginBottom: 15,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#9E9E9E',
    textAlign: 'center',
    lineHeight: 20,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: 30,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  closeButton: {
    fontSize: 24,
    color: '#666',
  },
  providerOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  providerOptionIcon: {
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  providerOptionLogoText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#2C3E50',
  },
  providerOptionText: {
    flex: 1,
    fontSize: 17,
    color: '#000',
  },
  checkmark: {
    fontSize: 24,
    color: '#3498DB',
  },
  stationOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  stationOptionText: {
    fontSize: 16,
    color: '#000',
  },
});