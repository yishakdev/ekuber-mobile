import {
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Alert,
} from "react-native";
import React, { useRef, useState } from "react";
import { CommonActions } from "@react-navigation/native";

import {
  AppContainer,
  AppBar,
  AppPhoneInput,
  AppTextInput,
  AppButton,
  MarginAuto,
} from "../components";

import { colors } from "../config";
import { axios, storage } from "../utils";
import { useStateValue, actionTypes } from "../context";

const LoginScreen = ({ navigation }) => {
  const phoneInput = useRef();

  const [, dispatch] = useStateValue();
  const [phone, setPhone] = useState();
  const [value, setValue] = useState();
  const [password, setPassword] = useState("");

  async function login() {
    const checkValid = phoneInput.current?.isValidNumber(value);

    if (!checkValid) {
      return Alert.alert("Error", "Please enter a valid phone number!");
    } else if (password === "") {
      return Alert.alert("Error", "Password is required!");
    }
    // else if (password.length < 8) {
    //   return Alert.alert(
    //     "Error",
    //     "Password must be at least 8 characters long!"
    //   );
    // }

    try {
      dispatch({
        type: actionTypes.SET_LOADING,
        isLoading: true,
      });
      const request = await axios.post("/api/user/login", {
        phone: phone,
        password: password,
      });

      dispatch({
        type: actionTypes.SET_LOADING,
        isLoading: false,
      });

      if (request.status == 200) {
        await storage.setItemToStorage("hasAuth", true);
        await storage.setItemToStorage("userId", request.data.data.userId);
        await storage.setItemToStorage("token", request.data.data.token);

        const resetAction = CommonActions.reset({
          index: 1,
          routes: [{ name: "Splash" }],
        });
        navigation.dispatch(resetAction);
      }
    } catch (err) {
      dispatch({
        type: actionTypes.SET_LOADING,
        isLoading: false,
      });
      if (err.code === "ECONNABORTED") {
        return Alert.alert("Error", err.message);
      }

      return Alert.alert("Error", err.response.data.message);
    }
  }

  return (
    <AppContainer>
      <AppBar navigation={navigation} title="Ekuber" />

      <ScrollView>
        <MarginAuto>
          <Text
            style={{
              marginTop: 32,
              fontFamily: "RobotoCondensed-Bold",
              fontSize: 32,
              textAlign: "center",
              color: colors.secondary,
            }}
          >
            Login to your account
          </Text>
          <AppPhoneInput
            containerStyle={{ marginTop: 16 }}
            refs={phoneInput}
            defaultValue={value}
            onChangeText={(text) => {
              setValue(text);
            }}
            onChangeFormattedText={(text) => {
              setPhone(text);
            }}
          />
          <AppTextInput
            style={{ marginTop: 16 }}
            placeholder="Password"
            keyboardType="visible-password"
            value={password}
            onChangeText={(text) => {
              setPassword(text);
            }}
          />
          <AppButton
            style={{ marginTop: 16 }}
            variant="primary"
            text="LOGIN"
            onPress={login}
          />
          <TouchableOpacity onPress={() => navigation.navigate("Register")}>
            <Text
              style={{
                marginTop: 16,
                marginBottom: 16,
                // textDecorationLine: "underline",
                color: colors.primary,
                fontFamily: "RobotoCondensed-Regular",
                fontSize: 16,
                textAlign: "center",
              }}
            >
              Don't have an account yet? Register
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate("ForgotPassword")}
          >
            <Text
              style={{
                // marginTop: 16,
                marginBottom: 16,
                // textDecorationLine: "underline",
                color: colors.primary,
                fontFamily: "RobotoCondensed-Regular",
                fontSize: 16,
                textAlign: "center",
              }}
            >
              Forgot password ?
            </Text>
          </TouchableOpacity>
        </MarginAuto>
      </ScrollView>
    </AppContainer>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({});
