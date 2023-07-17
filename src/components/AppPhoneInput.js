import { StyleSheet, Text, View } from "react-native";
import React from "react";
import PhoneInput from "react-native-phone-number-input";

const AppPhoneInput = ({ containerStyle, refs, ...props }) => {
  return (
    <PhoneInput
      ref={refs}
      defaultCode="ET"
      layout="first"
      withShadow
      containerStyle={[
        {
          width: "100%",
          borderRadius: 5,
          height: 56,
        },
        containerStyle,
      ]}
      textContainerStyle={{
        borderRadius: 5,
        backgroundColor: "#FFF",
      }}
      textInputStyle={{
        height: 56,
        fontFamily: "RobotoCondensed-Regular",
      }}
      {...props}
    />
  );
};

export default AppPhoneInput;

const styles = StyleSheet.create({});
