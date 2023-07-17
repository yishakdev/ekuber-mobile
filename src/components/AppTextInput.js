import { StyleSheet, Text, View, TextInput } from "react-native";
import React from "react";

const AppTextInput = ({ style, ...props }) => {
  return <TextInput style={[styles.textInput, style]} {...props} />;
};

export default AppTextInput;

const styles = StyleSheet.create({
  textInput: {
    width: "100%",
    height: 56,
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 10,
    backgroundColor: "#FFF",
    borderRadius: 5,
    fontSize: 16,
    color: "#000",
    textAlign: "center",
    paddingLeft: 16,
    paddingRight: 16,
    fontFamily: "RobotoCondensed-Regular",
  },
});
