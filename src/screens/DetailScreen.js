import React from 'react';
import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
import { useItems } from '../ItemsContext';
import { daysLeft, statusFor, daysText, formatPrice, STATUS_COLORS } from '../rules';

export default function DetailScreen({ navigation, route }) {
  const { items, deleteItem } = useItems();
  const item = items.find((i) => i.id === route.params.id);
  if (!item) return null; // item was just deleted

  const days = daysLeft(item.expiry);
  const status = statusFor(days);

  // Dialog "Delete <name>?" — only the Delete button removes the item.
  const confirmDelete = () =>
    Alert.alert(`Delete ${item.name}?`, undefined, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteItem(item.id);
          navigation.goBack();
        },
      },
    ]);

  const Field = ({ label, value, color }) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, color && { color, fontWeight: 'bold' }]}>{value}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Field label="Name" value={item.name} />
      <Field label="Expiry date" value={new Date(item.expiry).toDateString()} />
      <Field label="Days" value={daysText(days)} />
      <Field label="Status" value={status} color={STATUS_COLORS[status]} />
      <Field label="Price" value={formatPrice(item.price)} />
      <Field label="Barcode" value={item.barcode || '—'} />

      <View style={styles.buttons}>
        <Pressable style={[styles.button, { backgroundColor: '#1565c0' }]}
          onPress={() => navigation.navigate('Form', { id: item.id })}>
          <Text style={styles.buttonText}>Edit</Text>
        </Pressable>
        <Pressable style={[styles.button, { backgroundColor: '#d32f2f' }]} onPress={confirmDelete}>
          <Text style={styles.buttonText}>Delete</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  field: { paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  label: { color: '#777', fontSize: 13 },
  value: { fontSize: 17, marginTop: 2 },
  buttons: { flexDirection: 'row', gap: 12, marginTop: 24 },
  button: { flex: 1, padding: 14, borderRadius: 8 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
});
