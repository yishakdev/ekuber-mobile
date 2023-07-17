import { ScrollView, StyleSheet, Image, View, Text } from "react-native";
import React from "react";
import { CommonActions } from "@react-navigation/native";

import { AppContainer, AppBar, MarginAuto, AppButton } from "../components";
import { API_BASE_URL, colors } from "../config";
import { useStateValue, actionTypes } from "../context";
import { storage } from "../utils";

const ProfileCard = ({ title, content }) => {
  return (
    <View
      style={{
        width: "50%",
        // height: 150,
        backgroundColor: "#FFF",
        // shadowColor: "#171717",
        // shadowOffset: { width: -2, height: 4 },
        // shadowOpacity: 0.2,
        // elevation: 5,
        // shadowRadius: 5,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
        borderColor: "#CCC",
        borderRightWidth: 1,
        borderLeftWidth: 1,
      }}
    >
      <Text
        style={{
          fontSize: 55,
          color: colors.primary,
          fontFamily: "RobotoCondensed-Bold",
        }}
      >
        {content}
      </Text>
      <Text
        style={{
          textTransform: "uppercase",
          color: colors.primary,
          fontSize: 20,
          fontFamily: "RobotoCondensed-Regular",
        }}
      >
        {title}
      </Text>
    </View>
  );
};

const ProfileScreen = ({ navigation }) => {
  const [state, dispatch] = useStateValue();
  return (
    <AppContainer>
      <AppBar navigation={navigation} title="Ekuber" />

      <MarginAuto>
        <ScrollView>
          <View
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              source={{
                uri: API_BASE_URL + "/public/uploads/avatar/" + state.avatar,
              }}
              style={{
                width: 100,
                height: 100,
                borderRadius: 50,
                borderWidth: 3,
                borderColor: colors.primary,
                marginTop: 24,
              }}
            />

            <Text
              style={{
                marginTop: 8,
                fontFamily: "RobotoCondensed-Bold",
                fontSize: 24,
              }}
            >
              {state.name}
            </Text>

            <View
              style={{
                marginTop: 16,
                display: "flex",
                flexDirection: "row",
                justifyContent: "space-between",
              }}
            >
              <ProfileCard title="Balance" content={state.balance} />
              <ProfileCard title="Round" content={state.round} />
            </View>

            <AppButton
              variant="primary"
              style={{ marginTop: 16 }}
              text="EDIT PROFILE"
              onPress={() => {
                navigation.navigate("EditProfile");
              }}
            />
            <AppButton
              variant="secondary"
              style={{ marginTop: 16 }}
              text="LOGOUT"
              onPress={async () => {
                await storage.setItemToStorage("hasAuth", false);
                await storage.setItemToStorage("userId", "");
                await storage.setItemToStorage("token", "");

                dispatch({
                  type: actionTypes.SET_USER,
                  hasAuth: false,
                  id: null,
                  first_name: null,
                  last_name: null,
                  phone: null,
                  avatar: null,
                  referral_code: null,
                  balance: null,
                  round: null,
                  token: null,
                  bank_name: null,
                  account_holder_name: null,
                  account_number: null,
                });

                const resetAction = CommonActions.reset({
                  index: 1,
                  routes: [{ name: "Splash" }],
                });
                navigation.dispatch(resetAction);
              }}
            />
          </View>
        </ScrollView>
      </MarginAuto>
    </AppContainer>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({});
