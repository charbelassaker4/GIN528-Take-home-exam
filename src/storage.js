import AsyncStorage from '@react-native-async-storage/async-storage';

// All items are kept as one JSON array under this key on the phone.
const KEY = 'pocketpantry.items';

export async function loadItems() {
  const json = await AsyncStorage.getItem(KEY);
  return json ? JSON.parse(json) : [];
}

export async function saveItems(items) {
  await AsyncStorage.setItem(KEY, JSON.stringify(items));
}
