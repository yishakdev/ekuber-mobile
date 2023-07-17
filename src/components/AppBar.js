import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";

import { colors } from "../config";
import { useStateValue } from "../context";

const AppBar = ({ title, navigation }) => {
  const [state] = useStateValue();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={{ display: "flex", flexDirection: "row" }}>
        <TouchableOpacity onPress={() => navigation.navigate("Notifications")}>
          <Image
            source={require("../assets/images/ic-notifications-light.png")}
            style={styles.icon}
          />
        </TouchableOpacity>

        {state.hasAuth ? (
          <TouchableOpacity onPress={() => navigation.navigate("Profile")}>
            <Image
              source={require("../assets/images/ic-profile.png")}
              style={[styles.icon, { marginLeft: 8 }]}
            />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

export default AppBar;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 56,
    backgroundColor: colors.primary,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 16,
    paddingRight: 16,

    shadowColor: "#171717",
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 10,
  },

  title: {
    fontSize: 24,
    color: "#FFF",
    fontFamily: "RobotoCondensed-Bold",
  },

  icon: {
    width: 30,
    height: 30,
  },
});
