import { StyleSheet, Text, View } from "react-native";
import SelectDropdown from "react-native-select-dropdown";

import React from "react";

const AppSelectDropdown = ({
  data,
  setSelectedItem,
  defaultButtonText,
  defaultValue,
}) => {
  return (
    <View style={{ width: "100%" }}>
      <SelectDropdown
        data={data}
        onSelect={(selectedItem, index) => {
          setSelectedItem(selectedItem);
        }}
        buttonTextAfterSelection={(selectedItem, index) => {
          return selectedItem;
        }}
        rowTextForSelection={(item, index) => {
          return item;
        }}
        buttonStyle={styles.dropDownStyle}
        defaultButtonText={defaultButtonText}
        rowTextStyle={{ fontSize: 16, fontFamily: "RobotoCondensed-Regular" }}
        buttonTextStyle={{
          fontFamily: "RobotoCondensed-Regular",
          fontSize: 16,
        }}
        defaultValue={defaultValue}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  dropDownStyle: {
    width: "100%",
    borderRadius: 5,
    backgroundColor: "#FFF",
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 10,
    marginTop: 16,
  },
});

export default AppSelectDropdown;
