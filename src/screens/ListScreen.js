import React, { useLayoutEffect } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useItems } from '../ItemsContext';
import { daysLeft, statusFor, daysText, formatPrice, sortItems, STATUS_COLORS } from '../rules';

export default function ListScreen({ navigation }) {
  const { items } = useItems();
  const sorted = sortItems(items);
  // Space taken by the phone's navigation bar, so the button stays above it.
  const insets = useSafeAreaInsets();

  // Title shows the number of items, e.g. "PocketPantry (6)".
  useLayoutEffect(() => {
    navigation.setOptions({ title: `PocketPantry (${items.length})` });
  }, [navigation, items.length]);

  const renderItem = ({ item }) => {
    const days = daysLeft(item.expiry);
    const status = statusFor(days);
    return (
      <Pressable style={styles.row} onPress={() => navigation.navigate('Detail', { id: item.id })}>
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.sub}>
            {daysText(days)} · {formatPrice(item.price)}
          </Text>
        </View>
        <Text style={[styles.badge, { backgroundColor: STATUS_COLORS[status] }]}>{status}</Text>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      {items.length === 0 ? (
        <Text style={styles.empty}>Your pantry is empty</Text>
      ) : (
        <FlatList data={sorted} keyExtractor={(i) => i.id} renderItem={renderItem} />
      )}
      <Pressable
        style={[styles.addButton, { marginBottom: 16 + insets.bottom }]}
        onPress={() => navigation.navigate('Form')}>
        <Text style={styles.addText}>+ Add item</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  name: { fontSize: 17, fontWeight: '600' },
  sub: { color: '#555', marginTop: 4 },
  badge: {
    color: '#fff',
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
  },
  empty: { textAlign: 'center', marginTop: 60, fontSize: 18, color: '#777' },
  addButton: { margin: 16, padding: 14, borderRadius: 8, backgroundColor: '#1565c0' },
  addText: { color: '#fff', textAlign: 'center', fontSize: 16, fontWeight: 'bold' },
});
