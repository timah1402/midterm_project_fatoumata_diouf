import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, TextInput, Modal, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function BankLinkingScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTab, setSelectedTab] = useState('Bank');
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [selectedInstitution, setSelectedInstitution] = useState(null);

  const banks = [
    { id: 1, name: 'Afrika Banque Sénégal', logo: '🏦', color: '#FED7AA' },
    { id: 2, name: 'BCI Senegal', logo: '🏦', color: '#DBEAFE' },
    { id: 3, name: 'BGFIBank SÉNÉGAL', logo: '🏦', color: '#DBEAFE' },
    { id: 4, name: 'BIMAO', logo: '🏦', color: '#DBEAFE' },
    { id: 5, name: 'BNDE', logo: '🏦', color: '#FED7AA' },
    { id: 6, name: 'BOA', logo: '🏦', color: '#D1FAE5' },
    { id: 7, name: 'BSIC', logo: '🏦', color: '#E5E7EB' },
    { id: 8, name: 'Banque Atlantique', logo: '🏦', color: '#FED7AA' },
    { id: 9, name: 'Banque Islamique', logo: '🏦', color: '#E0E7FF' },
    { id: 10, name: 'Banque de l\'Habitat du Sénégal', logo: '🏦', color: '#D1FAE5' },
    { id: 11, name: 'CBAO', logo: '🏦', color: '#FEE2E2' },
    { id: 12, name: 'Coris Bank', logo: '🏦', color: '#DBEAFE' },
  ];

  const mfis = [
    { id: 1, name: 'ACEP', logo: '🏛️', color: '#D1FAE5' },
    { id: 2, name: 'CMS', logo: '🏛️', color: '#DBEAFE' },
    { id: 3, name: 'PAMECAS', logo: '🏛️', color: '#FEF3C7' },
    { id: 4, name: 'Microcred', logo: '🏛️', color: '#EDE9FE' },
    { id: 5, name: 'U-IMCEC', logo: '🏛️', color: '#CFFAFE' },
    { id: 6, name: 'CAURIE', logo: '🏛️', color: '#FEE2E2' },
  ];

  const institutions = selectedTab === 'Bank' ? banks : mfis;
  
  const filteredInstitutions = institutions.filter(institution =>
    institution.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleInstitutionPress = (institution) => {
    setSelectedInstitution(institution);
    setShowLinkModal(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={28} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Link your bank or MFI</Text>
        <View style={{ width: 28 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={22} color="#9CA3AF" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search"
            placeholderTextColor="#9CA3AF"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#9CA3AF" />
            </TouchableOpacity>
          )}
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[styles.tab, selectedTab === 'Bank' && styles.tabActive]}
            onPress={() => setSelectedTab('Bank')}
          >
            <Ionicons 
              name="business" 
              size={20} 
              color={selectedTab === 'Bank' ? '#000' : '#6B7280'} 
            />
            <Text style={[styles.tabText, selectedTab === 'Bank' && styles.tabTextActive]}>
              Bank
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.tab, selectedTab === 'MFI' && styles.tabActive]}
            onPress={() => setSelectedTab('MFI')}
          >
            <Ionicons 
              name="business-outline" 
              size={20} 
              color={selectedTab === 'MFI' ? '#000' : '#6B7280'} 
            />
            <Text style={[styles.tabText, selectedTab === 'MFI' && styles.tabTextActive]}>
              MFI
            </Text>
          </TouchableOpacity>
        </View>

        {/* Info Banner - Not shown in screenshot, removing */}

        {/* Institutions List */}
        <View style={styles.institutionsSection}>
          <Text style={styles.sectionTitle}>{selectedTab}</Text>
          
          {filteredInstitutions.map((institution) => (
            <TouchableOpacity
              key={institution.id}
              style={styles.institutionCard}
              onPress={() => handleInstitutionPress(institution)}
              activeOpacity={0.7}
            >
              <View style={[styles.institutionLogo, { backgroundColor: institution.color }]}>
                <Text style={styles.institutionEmoji}>{institution.logo}</Text>
              </View>
              <View style={styles.institutionInfo}>
                <Text style={styles.institutionName}>{institution.name}</Text>
              </View>
            </TouchableOpacity>
          ))}

          {filteredInstitutions.length === 0 && (
            <View style={styles.emptyState}>
              <Ionicons name="search-outline" size={64} color="#D1D5DB" />
              <Text style={styles.emptyStateTitle}>No results found</Text>
              <Text style={styles.emptyStateDescription}>
                Try a different search term
              </Text>
            </View>
          )}
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: 40 }} />
      </ScrollView>

      {/* Link Account Modal */}
      <Modal
        visible={showLinkModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowLinkModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Link {selectedInstitution?.name}</Text>
              <TouchableOpacity onPress={() => setShowLinkModal(false)}>
                <Ionicons name="close" size={24} color="#000" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              {/* Institution Info */}
              <View style={styles.modalInstitutionInfo}>
                <View style={[styles.modalInstitutionLogo, { backgroundColor: selectedInstitution?.color + '15' }]}>
                  <Text style={styles.modalInstitutionEmoji}>{selectedInstitution?.logo}</Text>
                </View>
                <Text style={styles.modalInstitutionName}>{selectedInstitution?.name}</Text>
                <Text style={styles.modalInstitutionType}>{selectedTab}</Text>
              </View>

              {/* Account Number Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Account Number</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your account number"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="numeric"
                />
              </View>

              {/* Account Holder Name Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Account Holder Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter account holder name"
                  placeholderTextColor="#9CA3AF"
                />
              </View>

              {/* Phone Number Input */}
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Phone Number</Text>
                <View style={styles.phoneInputContainer}>
                  <Text style={styles.countryCode}>+221</Text>
                  <TextInput
                    style={styles.phoneInput}
                    placeholder="77 123 45 67"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="phone-pad"
                  />
                </View>
              </View>

              {/* Info Box */}
              <View style={styles.modalInfoBox}>
                <Ionicons name="shield-checkmark" size={20} color="#22C55E" />
                <View style={styles.modalInfoTextContainer}>
                  <Text style={styles.modalInfoTitle}>Secure Connection</Text>
                  <Text style={styles.modalInfoDescription}>
                    Your account information is encrypted and secure
                  </Text>
                </View>
              </View>

              {/* Terms */}
              <View style={styles.termsContainer}>
                <Ionicons name="checkmark-circle" size={20} color="#0891B2" />
                <Text style={styles.termsText}>
                  By linking your account, you agree to our{' '}
                  <Text style={styles.termsLink}>Terms & Conditions</Text>
                </Text>
              </View>
            </ScrollView>

            {/* Link Button */}
            <View style={styles.modalFooter}>
              <TouchableOpacity style={styles.linkButton} activeOpacity={0.8}>
                <Text style={styles.linkButtonText}>Link Account</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  content: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#000',
  },
  tabsContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 16,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    padding: 3,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#FFFFFF',
  },
  tabText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#6B7280',
    marginLeft: 6,
  },
  tabTextActive: {
    color: '#000',
    fontWeight: '600',
  },
  linkedSection: {
    marginHorizontal: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  linkedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#22C55E',
  },
  linkedIcon: {
    marginRight: 12,
  },
  linkedInfo: {
    flex: 1,
  },
  linkedName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  linkedDetails: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 2,
  },
  linkedDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  infoBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#ECFEFF',
    marginHorizontal: 16,
    padding: 14,
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 16,
  },
  infoText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: '#0891B2',
    lineHeight: 18,
  },
  institutionsSection: {
    marginHorizontal: 16,
    marginTop: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    overflow: 'hidden',
  },
  institutionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderRadius: 0,
    marginBottom: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  institutionLogo: {
    width: 48,
    height: 48,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  institutionEmoji: {
    fontSize: 24,
  },
  institutionInfo: {
    flex: 1,
  },
  institutionName: {
    fontSize: 16,
    fontWeight: '400',
    color: '#000',
  },
  institutionCode: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyStateDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  modalBody: {
    padding: 20,
  },
  modalInstitutionInfo: {
    alignItems: 'center',
    marginBottom: 30,
  },
  modalInstitutionLogo: {
    width: 80,
    height: 80,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalInstitutionEmoji: {
    fontSize: 40,
  },
  modalInstitutionName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginBottom: 6,
    textAlign: 'center',
  },
  modalInstitutionType: {
    fontSize: 14,
    color: '#6B7280',
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#000',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 10,
    fontSize: 16,
    color: '#000',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  phoneInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  countryCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginRight: 10,
  },
  phoneInput: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: '#000',
  },
  modalInfoBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F0FDF4',
    padding: 14,
    borderRadius: 12,
    marginBottom: 20,
  },
  modalInfoTextContainer: {
    flex: 1,
    marginLeft: 10,
  },
  modalInfoTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#166534',
    marginBottom: 4,
  },
  modalInfoDescription: {
    fontSize: 13,
    color: '#15803D',
    lineHeight: 18,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  termsText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
  },
  termsLink: {
    color: '#0891B2',
    fontWeight: '600',
  },
  modalFooter: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  linkButton: {
    backgroundColor: '#0891B2',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  linkButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});