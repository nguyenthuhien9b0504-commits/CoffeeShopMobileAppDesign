import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  StatusBar,
} from 'react-native';
import { colors } from '../theme/colors';
import imageMap from '../data/imageMap';

export default function OrderScreen({ route, navigation }) {
  const { coffee, size } = route.params;
  const [quantity, setQuantity] = useState(1);
  const [deliveryMode, setDeliveryMode] = useState('Deliver');
  const imageSource = imageMap[coffee.image] ?? imageMap['coffee_mocha'];

  const price = coffee.price;
  const deliveryFee = deliveryMode === 'Deliver' ? 1.0 : 0;
  const total = price * quantity + deliveryFee;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.backgroundLight} />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Order</Text>
          <View style={{ width: 36 }} />
        </View>

        {/* Delivery Toggle */}
        <View style={styles.toggleContainer}>
          {['Deliver', 'Pick Up'].map((mode) => (
            <TouchableOpacity
              key={mode}
              style={[styles.toggleButton, deliveryMode === mode && styles.toggleButtonActive]}
              onPress={() => setDeliveryMode(mode)}
            >
              <Text
                style={[styles.toggleText, deliveryMode === mode && styles.toggleTextActive]}
              >
                {mode}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.content}>
          {/* Delivery Address */}
          {deliveryMode === 'Deliver' && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Delivery Address</Text>
              <Text style={styles.addressMain}>Jl. Kpg Sutoyo</Text>
              <Text style={styles.addressSub}>
                Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai.
              </Text>
              <View style={styles.addressActions}>
                <TouchableOpacity style={styles.addressButton}>
                  <Text style={styles.addressButtonText}>✏ Edit Address</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.addressButton}>
                  <Text style={styles.addressButtonText}>📋 Add Note</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          <View style={styles.divider} />

          {/* Order Item */}
          <View style={styles.orderItem}>
            <View style={styles.orderItemLeft}>
              <View style={styles.orderItemImageContainer}>
                <Image source={imageSource} style={styles.orderItemImage} resizeMode="cover" />
              </View>
              <View>
                <Text style={styles.orderItemName}>{coffee.name}</Text>
                <Text style={styles.orderItemSubtitle}>{coffee.subtitle}</Text>
              </View>
            </View>
            <View style={styles.quantityRow}>
              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Text style={styles.qtyButtonText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.qtyValue}>{quantity}</Text>
              <TouchableOpacity
                style={styles.qtyButton}
                onPress={() => setQuantity(quantity + 1)}
              >
                <Text style={styles.qtyButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Discount */}
          <TouchableOpacity style={styles.discountRow}>
            <View style={styles.discountLeft}>
              <Text style={styles.discountIcon}>⊙</Text>
              <Text style={styles.discountText}>1 Discount is Applies</Text>
            </View>
            <Text style={styles.discountArrow}>›</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Payment Summary */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Payment Summary</Text>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Price</Text>
              <Text style={styles.summaryValue}>$ {(price * quantity).toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery Fee</Text>
              <View style={styles.deliveryFeeRow}>
                {deliveryMode === 'Deliver' && (
                  <Text style={styles.deliveryFeeOld}>$2.0</Text>
                )}
                <Text style={styles.summaryValue}>
                  ${deliveryFee.toFixed(1)}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Payment Method */}
          <TouchableOpacity style={styles.paymentRow}>
            <View style={styles.paymentLeft}>
              <View style={styles.walletIcon}>
                <Text style={styles.walletEmoji}>👛</Text>
              </View>
              <View>
                <Text style={styles.paymentMethod}>Cash/Wallet</Text>
                <Text style={styles.paymentTotal}>$ {total.toFixed(2)}</Text>
              </View>
            </View>
            <Text style={styles.paymentArrow}>▾</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Order Button */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.orderButton}
          onPress={() => navigation.navigate('Delivery')}
          activeOpacity={0.85}
        >
          <Text style={styles.orderButtonText}>Order</Text>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 56,
    paddingBottom: 16,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  backIcon: {
    fontSize: 28,
    color: colors.textDark,
    lineHeight: 32,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textDark,
  },
  toggleContainer: {
    flexDirection: 'row',
    marginHorizontal: 24,
    backgroundColor: '#EBEBEB',
    borderRadius: 16,
    padding: 4,
    marginBottom: 24,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  toggleButtonActive: {
    backgroundColor: colors.primary,
  },
  toggleText: {
    fontSize: 14,
    color: colors.textGray,
    fontWeight: '600',
  },
  toggleTextActive: {
    color: colors.white,
  },
  content: {
    paddingHorizontal: 24,
  },
  section: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 10,
  },
  addressMain: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 4,
  },
  addressSub: {
    fontSize: 12,
    color: colors.textGray,
    marginBottom: 12,
  },
  addressActions: {
    flexDirection: 'row',
    gap: 10,
  },
  addressButton: {
    borderWidth: 1,
    borderColor: colors.divider,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: colors.white,
  },
  addressButtonText: {
    fontSize: 12,
    color: colors.textDark,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: 16,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  orderItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  orderItemImageContainer: {
    width: 54,
    height: 54,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: colors.cardBg,
  },
  orderItemImage: {
    width: '100%',
    height: '100%',
  },
  orderItemName: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 2,
  },
  orderItemSubtitle: {
    fontSize: 12,
    color: colors.textGray,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  qtyButton: {
    width: 28,
    height: 28,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: colors.divider,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  qtyButtonText: {
    fontSize: 18,
    color: colors.textDark,
    lineHeight: 22,
  },
  qtyValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textDark,
    minWidth: 20,
    textAlign: 'center',
  },
  discountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  discountLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  discountIcon: {
    fontSize: 18,
    color: colors.primary,
  },
  discountText: {
    fontSize: 14,
    color: colors.textDark,
    fontWeight: '500',
  },
  discountArrow: {
    fontSize: 20,
    color: colors.textGray,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.textGray,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textDark,
  },
  deliveryFeeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  deliveryFeeOld: {
    fontSize: 13,
    color: colors.textGray,
    textDecorationLine: 'line-through',
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  paymentLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  walletIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#FFF5EE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletEmoji: {
    fontSize: 20,
  },
  paymentMethod: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textDark,
  },
  paymentTotal: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
  },
  paymentArrow: {
    fontSize: 16,
    color: colors.textGray,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    paddingHorizontal: 24,
    paddingVertical: 20,
    paddingBottom: 36,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  orderButton: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
  },
  orderButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});
