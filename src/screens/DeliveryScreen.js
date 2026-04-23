import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
  Dimensions,
} from 'react-native';
import { colors } from '../theme/colors';

const { width, height } = Dimensions.get('window');

// Simple map placeholder with route lines
function MapPlaceholder() {
  return (
    <View style={styles.mapContainer}>
      <View style={styles.mapBg}>
        {/* Grid lines */}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <View
            key={`h${i}`}
            style={[styles.mapLineH, { top: 40 + i * 60 }]}
          />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <View
            key={`v${i}`}
            style={[styles.mapLineV, { left: 40 + i * 70 }]}
          />
        ))}
        {/* Route line */}
        <View style={styles.routeSegment1} />
        <View style={styles.routeSegment2} />
        <View style={styles.routeSegment3} />
        {/* Origin pin */}
        <View style={styles.originPin}>
          <Text style={styles.pinEmoji}>📍</Text>
        </View>
        {/* Destination pin */}
        <View style={styles.destPin}>
          <Text style={styles.pinEmoji}>🛵</Text>
        </View>
      </View>
      {/* Back button */}
      <TouchableOpacity style={styles.mapBackButton}>
        <Text style={styles.mapBackIcon}>‹</Text>
      </TouchableOpacity>
      {/* Location button */}
      <TouchableOpacity style={styles.locationButton}>
        <Text style={styles.locationButtonIcon}>⊕</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function DeliveryScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      <MapPlaceholder />

      {/* Bottom Sheet */}
      <View style={styles.bottomSheet}>
        {/* Handle */}
        <View style={styles.handle} />

        {/* ETA */}
        <Text style={styles.etaTitle}>10 minutes left</Text>
        <Text style={styles.etaSubtitle}>
          Delivery to <Text style={styles.etaAddress}>Jl. Kpg Sutayo</Text>
        </Text>

        {/* Progress Bar */}
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '70%' }]} />
        </View>

        {/* Status Card */}
        <View style={styles.statusCard}>
          <View style={styles.statusIconContainer}>
            <Text style={styles.statusEmoji}>🛵</Text>
          </View>
          <View style={styles.statusText}>
            <Text style={styles.statusTitle}>Delivered your order</Text>
            <Text style={styles.statusSubtitle}>
              We will deliver your goods to you in{'\n'}the shortes possible time.
            </Text>
          </View>
        </View>

        {/* Courier */}
        <View style={styles.courierCard}>
          <View style={styles.courierLeft}>
            <View style={styles.courierAvatar}>
              <Text style={styles.courierAvatarText}>👨</Text>
            </View>
            <View>
              <Text style={styles.courierName}>Brooklyn Simmons</Text>
              <Text style={styles.courierRole}>Personal Courier</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.callButton}>
            <Text style={styles.callIcon}>📞</Text>
          </TouchableOpacity>
        </View>

        {/* Home button */}
        <TouchableOpacity
          style={styles.homeButton}
          onPress={() => navigation.navigate('Home')}
          activeOpacity={0.85}
        >
          <Text style={styles.homeButtonText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundLight,
  },
  mapContainer: {
    height: height * 0.5,
    position: 'relative',
  },
  mapBg: {
    flex: 1,
    backgroundColor: '#E8EAE6',
    overflow: 'hidden',
  },
  mapLineH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#D0D3CE',
  },
  mapLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: '#D0D3CE',
  },
  routeSegment1: {
    position: 'absolute',
    left: 80,
    top: 100,
    width: 3,
    height: 120,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  routeSegment2: {
    position: 'absolute',
    left: 80,
    top: 100,
    width: 140,
    height: 3,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  routeSegment3: {
    position: 'absolute',
    left: 217,
    top: 100,
    width: 3,
    height: 80,
    backgroundColor: colors.primary,
    borderRadius: 2,
  },
  originPin: {
    position: 'absolute',
    left: 68,
    top: 210,
  },
  destPin: {
    position: 'absolute',
    left: 205,
    top: 168,
  },
  pinEmoji: {
    fontSize: 22,
  },
  mapBackButton: {
    position: 'absolute',
    top: 56,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mapBackIcon: {
    fontSize: 28,
    color: colors.textDark,
    lineHeight: 32,
  },
  locationButton: {
    position: 'absolute',
    top: 56,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  locationButtonIcon: {
    fontSize: 20,
    color: colors.textDark,
  },
  bottomSheet: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 36,
    marginTop: -24,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: colors.divider,
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 20,
  },
  etaTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 4,
  },
  etaSubtitle: {
    fontSize: 13,
    color: colors.textGray,
    textAlign: 'center',
    marginBottom: 16,
  },
  etaAddress: {
    fontWeight: '700',
    color: colors.textDark,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E8EAE6',
    borderRadius: 3,
    marginBottom: 20,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#27AE60',
    borderRadius: 3,
  },
  statusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundLight,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    gap: 12,
  },
  statusIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#FFF5EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusEmoji: {
    fontSize: 22,
  },
  statusText: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 2,
  },
  statusSubtitle: {
    fontSize: 11,
    color: colors.textGray,
    lineHeight: 16,
  },
  courierCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.backgroundLight,
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },
  courierLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  courierAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#D0D3CE',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  courierAvatarText: {
    fontSize: 28,
  },
  courierName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 2,
  },
  courierRole: {
    fontSize: 12,
    color: colors.textGray,
  },
  callButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.divider,
  },
  callIcon: {
    fontSize: 18,
  },
  homeButton: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  homeButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
