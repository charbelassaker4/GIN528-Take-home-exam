import React, { useState } from 'react';
import {
  View, Text, TextInput, Pressable, StyleSheet, ScrollView, ActivityIndicator, Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useItems } from '../ItemsContext';
import { validateItem, CURRENCY } from '../rules';
import { lookupBarcode } from '../api';

// One screen for both Add (no id param) and Edit (id param).
export default function FormScreen({ navigation, route }) {
  const { items, addItem, editItem } = useItems();
  const existing = items.find((i) => i.id === route.params?.id);
  const isAdding = !existing;

  const [name, setName] = useState(existing?.name ?? '');
  const [expiry, setExpiry] = useState(existing ? new Date(existing.expiry) : null);
  const [price, setPrice] = useState(existing ? String(existing.price) : '');
  const [barcode, setBarcode] = useState(existing?.barcode ?? '');
  const [showPicker, setShowPicker] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [lookupMsg, setLookupMsg] = useState('');

  const onLookup = async () => {
    if (!barcode.trim()) return setLookupMsg('Enter a barcode first');
    setLoading(true);
    setLookupMsg('');
    const result = await lookupBarcode(barcode);
    setLoading(false);
    if (result.name) setName(result.name.slice(0, 40));
    else setLookupMsg(result.error);
  };

  const onSave = () => {
    const errs = validateItem({ name, expiry, price }, isAdding);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return; // nothing saved until valid
    const item = {
      name: name.trim(),
      expiry: expiry.toISOString(),
      price: parseFloat(price.replace(',', '.')),
      barcode: barcode.trim(),
    };
    if (isAdding) addItem(item);
    else editItem({ ...existing, ...item });
    navigation.goBack();
  };

  const onDateChange = (event, date) => {
    setShowPicker(Platform.OS === 'ios');
    if (event.type === 'set' && date) setExpiry(date);
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.label}>Barcode (optional)</Text>
      <View style={styles.rowInputs}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          value={barcode}
          onChangeText={setBarcode}
          keyboardType="number-pad"
          placeholder="e.g. 3017624010701"
        />
        <Pressable
          style={[styles.smallButton, loading && styles.disabled]}
          onPress={onLookup}
          disabled={loading}
        >
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Look up</Text>}
        </Pressable>
      </View>
      {lookupMsg ? <Text style={styles.error}>{lookupMsg}</Text> : null}

      <Text style={styles.label}>Name *</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} maxLength={40} placeholder="e.g. Milk" />
      {errors.name && <Text style={styles.error}>{errors.name}</Text>}

      <Text style={styles.label}>Expiry date *</Text>
      <Pressable style={styles.input} onPress={() => setShowPicker(true)}>
        <Text>{expiry ? expiry.toDateString() : 'Choose a date'}</Text>
      </Pressable>
      {showPicker && (
        <DateTimePicker
          value={expiry ?? new Date()}
          mode="date"
          minimumDate={isAdding ? new Date() : undefined}
          onChange={onDateChange}
        />
      )}
      {errors.expiry && <Text style={styles.error}>{errors.expiry}</Text>}

      <Text style={styles.label}>Price ({CURRENCY}) *</Text>
      <TextInput
        style={styles.input}
        value={price}
        onChangeText={setPrice}
        keyboardType="decimal-pad"
        placeholder="e.g. 3.50"
      />
      {errors.price && <Text style={styles.error}>{errors.price}</Text>}

      <Pressable style={styles.saveButton} onPress={onSave}>
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#fff', flexGrow: 1 },
  label: { marginTop: 14, marginBottom: 6, fontWeight: '600' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10 },
  rowInputs: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  error: { color: '#d32f2f', marginTop: 4 },
  smallButton: {
    backgroundColor: '#1565c0', paddingHorizontal: 14, height: 44,
    borderRadius: 6, justifyContent: 'center', minWidth: 90, alignItems: 'center',
  },
  disabled: { opacity: 0.5 },
  saveButton: { marginTop: 28, padding: 14, borderRadius: 8, backgroundColor: '#2e7d32' },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
});
