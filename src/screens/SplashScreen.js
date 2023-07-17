import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { CommonActions } from "@react-navigation/native";
import NetInfo from "@react-native-community/netinfo";

import { storage, axios } from "../utils";
import { AppButton, AppContainer } from "../components";
import { actionTypes, useStateValue } from "../context";

const SplashScreen = ({ navigation }) => {
  const [hasConnection, setHasConnection] = useState(true);
  const [, dispatch] = useStateValue();

  useEffect(() => {
    // const resetAction = CommonActions.reset({
    //   index: 1,
    //   routes: [{ name: "Login" }],
    // });
    // navigation.dispatch(resetAction);

    isLoggedIn();
  }, []);

  async function isLoggedIn() {
    dispatch({
      type: actionTypes.SET_LOADING,
      isLoading: true,
    });
    const hasAuth = await storage.getItemFromStorage("hasAuth");
    if (hasAuth == null || hasAuth == false || hasAuth == "false") {
      const resetAction = CommonActions.reset({
        index: 1,
        routes: [{ name: "Login" }],
      });
      navigation.dispatch(resetAction);
    } else {
      try {
        const userId = await storage.getItemFromStorage("userId");
        const token = await storage.getItemFromStorage("token");

        const request = await axios.post("/api/user/get-user-details", {
          userId: userId,
          token: token,
        });
        if (request.status == 200) {
          dispatch({
            type: actionTypes.SET_USER,
            hasAuth: true,
            id: request.data.id,
            name: request.data.name,
            phone: request.data.phone,
            avatar: request.data.avatar,
            referral_code: request.data.referral_code,
            balance: request.data.balance,
            round: request.data.round,
            token: request.data.token,
            bank_name: request.data.bank_name,
            account_holder_name: request.data.account_holder_name,
            account_number: request.data.account_number,
          });
          const resetAction = CommonActions.reset({
            index: 1,
            routes: [{ name: "Main" }],
          });
          navigation.dispatch(resetAction);
        }
      } catch (err) {
        dispatch({
          type: actionTypes.SET_LOADING,
          isLoading: false,
        });
        setHasConnection(false);
      }
    }
  }

  return (
    <AppContainer style={styles.container}>
      <View style={{ width: "100%" }}>
        {hasConnection === false ? (
          <>
            <Text style={styles.notInternetText}>
              Unable to connect to our server. Make sure your are connected to
              the internet connection.
            </Text>

            <AppButton
              text="Retry"
              style={{ marginTop: 16 }}
              onPress={() => isLoggedIn()}
              variant="primary"
            />
          </>
        ) : null}
      </View>
    </AppContainer>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingLeft: 16,
    paddingRight: 16,
  },
  animation: {
    width: "100%",
  },
  notInternetText: {
    fontSize: 18,
    textAlign: "center",
    fontFamily: "RobotoCondensed-Regular",
  },
});
