import { StyleSheet, Text, TouchableOpacity } from "react-native";
import React from "react";
import { colors } from "../config";

const AppButton = ({ style, variant, disabled, text, ...props }) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        !disabled
          ? {
              backgroundColor:
                variant === "primary" ? colors.primary : colors.secondary,
            }
          : {
              backgroundColor: variant === "primary" ? "#DDD" : "#000",
            },
        style,
      ]}
      disabled={disabled}
      {...props}
    >
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  button: {
    width: "100%",
    height: 56,
    borderRadius: 5,
    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "#FFF",
    fontFamily: "RobotoCondensed-Regular",
    fontSize: 16,
  },
});
