import { StyleSheet, View } from "react-native";
import React from "react";

const MarginAuto = ({ children }) => {
  return <View style={styles.container}>{children}</View>;
};

export default MarginAuto;

const styles = StyleSheet.create({
  container: {
    marginLeft: 16,
    marginRight: 16,
  },
});
