import { SafeAreaView, StatusBar, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { useStateValue, actionTypes } from "../context";
import LottieView from "lottie-react-native";

import { colors } from "../config";

const MyStatusBar = ({ backgroundColor, ...props }) => (
  <View style={[styles.statusBar, { backgroundColor }]}>
    <SafeAreaView>
      <StatusBar translucent backgroundColor={backgroundColor} {...props} />
    </SafeAreaView>
  </View>
);

const AppContainer = ({ style, children }) => {
  const [state, dispatch] = useStateValue();

  useEffect(() => {
    dispatch({
      type: actionTypes.SET_LOADING,
      isLoading: false,
    });
  }, []);
  return (
    <View style={[styles.container, style]}>
      <MyStatusBar backgroundColor={colors.primary} barStyle="light-content" />

      {state.isLoading ? (
        <LottieView
          autoPlay
          loop
          source={require("../assets/animations/loading.json")}
          style={styles.animation}
        />
      ) : (
        children
      )}
    </View>
  );
};

export default AppContainer;

const STATUSBAR_HEIGHT = StatusBar.currentHeight;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  statusBar: {
    height: STATUSBAR_HEIGHT,
  },
  animation: {
    flex: 1,
  },
});
