import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function CreateVaultScreen() {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [vaultName, setVaultName] = useState('');

  const categories = [
    { id: 1, name: 'Emergency', emoji: '⚠️', color: '#B3E5FC' },
    { id: 2, name: 'Health', emoji: '🤕', color: '#B3E5FC' },
    { id: 3, name: 'Bills', emoji: '💡', color: '#B3E5FC' },
    { id: 4, name: 'Celebrations', emoji: '🎂', color: '#B3E5FC' },
    { id: 5, name: 'Studies', emoji: '📚', color: '#B3E5FC' },
    { id: 6, name: 'Business', emoji: '💼', color: '#B3E5FC' },
    { id: 7, name: 'Travel', emoji: '✈️', color: '#B3E5FC' },
    { id: 8, name: 'Tontine', emoji: '👥', color: '#B3E5FC' },
    { id: 9, name: 'Other', emoji: '💰', color: '#B3E5FC' },
  ];

  const handleCreateVault = () => {
    if (!selectedCategory) {
      Alert.alert('Category Required', 'Please select a category for your vault');
      return;
    }
    
    if (!vaultName.trim()) {
      Alert.alert('Name Required', 'Please enter a name for your vault');
      return;
    }

    Alert.alert(
      'Vault Created!',
      `Your ${vaultName} vault has been created successfully.`,
      [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Back Button */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>←</Text>
        </TouchableOpacity>

        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.mainTitle}>What is your Vault for?</Text>
        </View>

        {/* Categories Grid */}
        <View style={styles.categoriesGrid}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryCard,
                selectedCategory?.id === category.id && styles.categoryCardSelected,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                <Text style={styles.emoji}>{category.emoji}</Text>
              </View>
              <Text style={styles.categoryName}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Vault Name Input */}
        {selectedCategory && (
          <View style={styles.nameSection}>
            <Text style={styles.nameLabel}>Name your Vault</Text>
            <TextInput
              style={styles.nameInput}
              placeholder={`e.g., ${selectedCategory.name} Fund`}
              placeholderTextColor="#999"
              value={vaultName}
              onChangeText={setVaultName}
              maxLength={30}
            />
            <Text style={styles.charCounter}>{vaultName.length}/30</Text>
          </View>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Create Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[
            styles.createButton,
            (!selectedCategory || !vaultName.trim()) && styles.createButtonDisabled,
          ]}
          onPress={handleCreateVault}
          disabled={!selectedCategory || !vaultName.trim()}
        >
          <Text style={styles.createButtonText}>Create Vault</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
  },
  backButton: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    marginTop: 10,
  },
  backButtonText: {
    fontSize: 32,
    color: '#000',
  },
  titleSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    alignItems: 'center',
  },
  mainTitle: {
    fontSize: 26,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    paddingBottom: 20,
    justifyContent: 'center',
  },
  categoryCard: {
    width: '30%',
    aspectRatio: 0.9,
    margin: '1.5%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
  },
  categoryCardSelected: {
    backgroundColor: '#F0F9FF',
    borderRadius: 20,
  },
  categoryIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  emoji: {
    fontSize: 50,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '400',
    color: '#000',
    textAlign: 'center',
  },
  nameSection: {
    paddingHorizontal: 30,
    paddingVertical: 20,
    marginTop: 10,
  },
  nameLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  nameInput: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 10,
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  charCounter: {
    fontSize: 12,
    color: '#999',
    textAlign: 'right',
    marginTop: 8,
  },
  footer: {
    paddingHorizontal: 30,
    paddingBottom: 40,
    paddingTop: 10,
    backgroundColor: '#FFF',
  },
  createButton: {
    backgroundColor: '#81D4FA',
    paddingVertical: 20,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  createButtonDisabled: {
    backgroundColor: '#E0E0E0',
  },
  createButtonText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#FFF',
  },
});