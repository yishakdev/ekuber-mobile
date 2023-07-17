import AsyncStorage from "@react-native-async-storage/async-storage";

const storage = {
  getItemFromStorage: async function (key) {
    const value = await AsyncStorage.getItem(key);

    return value;
  },
  setItemToStorage: async function (key, value) {
    if (typeof value === "string" || value instanceof String) {
      await AsyncStorage.setItem(key, value);
    } else {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    }

    return true;
  },
};

export default storage;
