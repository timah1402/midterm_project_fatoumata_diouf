import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const router = useRouter();

  const settingsSections = [
    {
      title: 'Account',
      items: [
        { id: 1, label: 'Add another account', icon: 'briefcase-outline', action: 'navigate' },
      ],
    },
    {
      title: 'Share',
      items: [
        { id: 2, label: 'Invite a friend to join Wave', icon: 'share-outline', action: 'navigate' },
        { id: 3, label: 'Redeem promo code', icon: 'sparkles-outline', action: 'navigate' },
      ],
    },
    {
      title: 'Support',
      items: [
        { id: 4, label: 'Contact Support', icon: 'call-outline', action: 'navigate' },
        { id: 5, label: 'Find nearby agents', icon: 'location-outline', action: 'navigate' },
        { id: 6, label: 'Check limits', icon: 'clipboard-outline', action: 'navigate' },
      ],
    },
    {
      title: 'Security',
      items: [
        { id: 7, label: 'Your connected devices', icon: 'phone-portrait-outline', action: 'navigate' },
        { id: 8, label: 'Reset secret code', icon: 'shield-outline', action: 'navigate' },
      ],
    },
  ];

  const handleItemPress = (item) => {
    Alert.alert('Coming Soon', `${item.label} feature will be available soon`);
  };

  const handleLogout = () => {
    Alert.alert(
      'Log out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log out',
          style: 'destructive',
          onPress: () => router.replace('/'),
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Settings Sections */}
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionCard}>
              {section.items.map((item, itemIndex) => (
                <View key={item.id}>
                  <TouchableOpacity
                    style={styles.settingItem}
                    onPress={() => handleItemPress(item)}
                  >
                    <View style={styles.settingLeft}>
                      <View style={styles.iconContainer}>
                        <Ionicons name={item.icon} size={24} color="#000" />
                      </View>
                      <Text style={styles.settingLabel}>{item.label}</Text>
                    </View>
                  </TouchableOpacity>
                  {itemIndex < section.items.length - 1 && <View style={styles.divider} />}
                </View>
              ))}
            </View>
          </View>
        ))}

        {/* Logout Button */}
        <View style={styles.section}>
          <View style={styles.sectionCard}>
            <TouchableOpacity style={styles.settingItem} onPress={handleLogout}>
              <View style={styles.settingLeft}>
                <View style={styles.iconContainer}>
                  <Ionicons name="log-out-outline" size={24} color="#000" />
                </View>
                <Text style={styles.settingLabel}>Log out (77 795 18 03)</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8E8E8',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#E8E8E8',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
  },
  content: {
    flex: 1,
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '400',
    color: '#666',
    marginBottom: 8,
    marginLeft: 0,
    textTransform: 'capitalize',
  },
  sectionCard: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: '#000',
    fontWeight: '400',
  },
  divider: {
    height: 0.5,
    backgroundColor: '#E0E0E0',
    marginLeft: 68,
  },
  bottomPadding: {
    height: 40,
  },
});