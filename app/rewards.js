import { View, Text, StyleSheet, TouchableOpacity, FlatList, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import { rewards, totalRewards } from '../data/database';
import Svg, { Path, Circle, Rect, G } from 'react-native-svg';

export default function RewardsScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>←</Text>
        </TouchableOpacity>
      </View>

      {/* Total Rewards Section */}
      <View style={styles.totalSection}>
        <Text style={styles.totalLabel}>TOTAL REWARDS</Text>
        <Text style={styles.totalAmount}>{totalRewards}F</Text>
        
        {/* Map Illustration */}
        <View style={styles.mapContainer}>
          <Svg width="100%" height="180" viewBox="0 0 400 180">
            {/* Yellow land mass */}
            <Path
              d="M 0 80 Q 50 60 100 70 Q 150 80 200 85 Q 250 90 300 100 Q 350 110 400 100 L 400 180 L 0 180 Z"
              fill="#FFC107"
            />
            
            {/* Light blue water on the right */}
            <Path
              d="M 300 100 Q 350 110 400 100 L 400 0 Q 380 40 360 60 Q 340 80 320 90 Z"
              fill="#81D4FA"
            />
            
            {/* Small water pools */}
            <Circle cx="370" cy="120" r="15" fill="#B3E5FC" opacity="0.7" />
            <Circle cx="400" cy="135" r="12" fill="#B3E5FC" opacity="0.7" />
            <Circle cx="460" cy="125" r="10" fill="#B3E5FC" opacity="0.7" />
            
            {/* Gift box */}
            <G transform="translate(170, 50)">
              <Rect x="0" y="15" width="40" height="35" fill="#66BB6A" rx="2" />
              <Rect x="0" y="10" width="40" height="8" fill="#81C784" rx="2" />
              <Rect x="17" y="0" width="6" height="50" fill="#81C784" />
              <Rect x="0" y="22" width="40" height="6" fill="#81C784" />
            </G>
            
            {/* Path markers - checkmarks and location pins */}
            {/* Blue checkmark square */}
            <G transform="translate(20, 115)">
              <Rect x="0" y="0" width="35" height="35" fill="#29B6F6" rx="4" />
              <Path d="M 12 18 L 16 22 L 24 14" stroke="white" strokeWidth="2" fill="none" />
              <Circle cx="8" cy="8" r="2" fill="#4DD0E1" />
              <Circle cx="27" cy="27" r="2" fill="#4DD0E1" />
            </G>
            
            {/* Small checkmark circle */}
            <Circle cx="130" cy="145" r="12" fill="#29B6F6" />
            <Path d="M 125 145 L 128 148 L 135 141" stroke="white" strokeWidth="2" fill="none" />
            
            {/* Pink location pin with checkmarks */}
            <G transform="translate(200, 110)">
              <Circle cx="0" cy="-8" r="18" fill="#EC407A" />
              <Circle cx="0" cy="-8" r="12" fill="white" />
              <Path d="M -4 -8 L -2 -6 L 4 -12" stroke="#EC407A" strokeWidth="2" fill="none" />
              <Path d="M 0 10 L -6 2 L 6 2 Z" fill="#EC407A" />
              
              {/* Pink checkmark below */}
              <Circle cx="0" cy="30" r="10" fill="#EC407A" />
              <Path d="M -3 30 L -1 32 L 3 28" stroke="white" strokeWidth="1.5" fill="none" />
            </G>
            
            {/* Light blue milestone boxes on right */}
            <G transform="translate(390, 125)">
              <Rect x="0" y="0" width="45" height="50" fill="#81D4FA" rx="4" />
              <Text x="22" y="35" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle">79</Text>
              <Circle cx="15" cy="12" r="2" fill="white" opacity="0.5" />
              <Circle cx="35" cy="18" r="2" fill="white" opacity="0.5" />
            </G>
            
            <G transform="translate(460, 115)">
              <Rect x="0" y="0" width="45" height="50" fill="#4FC3F7" rx="4" />
              <Text x="22" y="35" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle">80</Text>
              <Circle cx="12" cy="10" r="2" fill="white" opacity="0.5" />
              <Circle cx="38" cy="15" r="2" fill="white" opacity="0.5" />
              <Circle cx="25" cy="8" r="1.5" fill="white" opacity="0.5" />
            </G>
          </Svg>
        </View>
      </View>

      {/* Rewards List */}
      <View style={styles.rewardsSection}>
        <Text style={styles.sectionTitle}>Your Rewards</Text>
        <FlatList
          data={rewards}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.rewardRow}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.rewardCard}>
              <View style={styles.rewardImage}>
                {/* Decorative background */}
                <View style={styles.rewardImageBg}>
                  <Text style={styles.decorStar}>✦</Text>
                  <Text style={styles.decorStar}>✦</Text>
                  <Text style={styles.decorCurve}>⌇</Text>
                  <Text style={styles.decorCurve2}>℮</Text>
                </View>
                {/* Photo frames */}
                <View style={styles.photoFrame}>
                  <View style={styles.photo}>
                    <Text style={styles.photoIcon}>💰</Text>
                  </View>
                </View>
                <View style={styles.photoFrame2}>
                  <View style={styles.photo}>
                    <Text style={styles.photoIcon}>💰</Text>
                  </View>
                </View>
              </View>
              <View
                style={[
                  styles.rewardStatus,
                  item.status === 'awarded'
                    ? styles.statusAwarded
                    : styles.statusExpired,
                ]}
              >
                <Text
                  style={[
                    styles.statusText,
                    item.status === 'awarded'
                      ? styles.statusTextAwarded
                      : styles.statusTextExpired,
                  ]}
                >
                  {item.status === 'awarded' ? 'Awarded' : 'Expired'}
                </Text>
              </View>
              <View style={styles.rewardInfo}>
                <Text style={styles.rewardTitle}>{item.title}</Text>
                <Text style={styles.rewardDescription}>{item.description}</Text>
              </View>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  backButton: {
    fontSize: 28,
    color: '#1E3A8A',
  },
  totalSection: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  totalLabel: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 8,
    letterSpacing: 1.5,
    fontWeight: '500',
  },
  totalAmount: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 15,
  },
  mapContainer: {
    width: '100%',
    height: 180,
    marginTop: 10,
  },
  rewardsSection: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 25,
    paddingHorizontal: 20,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 20,
  },
  rewardRow: {
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  rewardCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  rewardImage: {
    height: 120,
    backgroundColor: '#CBD5E1',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  rewardImageBg: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  decorStar: {
    position: 'absolute',
    fontSize: 20,
    color: '#94A3B8',
    opacity: 0.4,
    top: 15,
    left: 20,
  },
  decorCurve: {
    position: 'absolute',
    fontSize: 24,
    color: '#94A3B8',
    opacity: 0.3,
    bottom: 20,
    left: 15,
  },
  decorCurve2: {
    position: 'absolute',
    fontSize: 32,
    color: '#94A3B8',
    opacity: 0.3,
    top: 20,
    right: 15,
  },
  photoFrame: {
    width: 50,
    height: 45,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    padding: 3,
    transform: [{ rotate: '-8deg' }],
    position: 'absolute',
    left: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  photoFrame2: {
    width: 50,
    height: 45,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    padding: 3,
    transform: [{ rotate: '12deg' }],
    position: 'absolute',
    right: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  photo: {
    flex: 1,
    backgroundColor: '#E2E8F0',
    borderRadius: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  photoIcon: {
    fontSize: 20,
  },
  rewardStatus: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  statusAwarded: {
    backgroundColor: '#86EFAC',
  },
  statusExpired: {
    backgroundColor: '#9CA3AF',
  },
  statusText: {
    fontSize: 15,
    fontWeight: '600',
  },
  statusTextAwarded: {
    color: '#047857',
  },
  statusTextExpired: {
    color: '#FFFFFF',
  },
  rewardInfo: {
    padding: 12,
  },
  rewardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 4,
  },
  rewardDescription: {
    fontSize: 12,
    color: '#94A3B8',
  },
});