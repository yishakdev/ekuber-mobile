import { StyleSheet, Text, View } from "react-native";
import React from "react";

import { AppContainer, AppBar, MarginAuto, AppButton } from "../components";

const WaitingForApproval = ({ navigation }) => {
  return (
    <AppContainer>
      <AppBar title="Ekuber" navigation={navigation} />

      <MarginAuto>
        <Text
          style={{
            marginTop: 24,
            textAlign: "center",
            fontSize: 36,
            fontFamily: "RobotoCondensed-Bold",
          }}
        >
          Wait For Approval
        </Text>
        <Text
          style={{
            textAlign: "center",
            fontSize: 18,
            marginTop: 16,
            fontFamily: "RobotoCondensed-Regular",
          }}
        >
          We are reviewing Your payment please wait for a moment.
        </Text>

        <AppButton
          style={{ marginTop: 16 }}
          variant="primary"
          text="Login"
          onPress={() => navigation.navigate("Login")}
        />
      </MarginAuto>
    </AppContainer>
  );
};

export default WaitingForApproval;

const styles = StyleSheet.create({});
