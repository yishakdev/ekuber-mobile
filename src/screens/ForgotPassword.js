import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useRef, useState } from "react";
import firebase from "firebase/compat/app/";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import { firebaseConfig } from "../config";

import {
  AppContainer,
  AppBar,
  MarginAuto,
  AppPhoneInput,
  AppTextInput,
  AppButton,
} from "../components";
import { colors } from "../config";
import { actionTypes, useStateValue } from "../context";
import { axios } from "../utils";

const ForgotPassword = ({ navigation }) => {
  const phoneInput = useRef();
  const recaptchaVerifier = useRef(null);
  const [, dispatch] = useStateValue();

  const [stage, setStage] = useState(1);
  const [phone, setPhone] = useState();
  const [value, setValue] = useState();
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [verificationId, setVerificationId] = useState(null);

  async function resetPassword(stage) {
    switch (stage) {
      case 1:
        const checkValid = phoneInput.current?.isValidNumber(value);

        if (!checkValid) {
          return Alert.alert("Error", "Please Enter a Valid Phone Number!");
        }

        sendVerification();
        break;
      case 2:
        if (code === "") {
          return Alert.alert("Error", "Invalid Code!");
        }

        const credential = firebase.auth.PhoneAuthProvider.credential(
          verificationId,
          code
        );

        firebase
          .auth()
          .signInWithCredential(credential)
          .then(() => {
            setStage(3);
          })
          .catch((err) => {
            Alert.alert("Error", "Invalid Code!");
          });
        break;
      case 3:
        try {
          dispatch({
            type: actionTypes.SET_LOADING,
            isLoading: true,
          });

          const request = await axios.post("/api/user/forgot-password", {
            phone: phone,
            password: password,
          });

          dispatch({
            type: actionTypes.SET_LOADING,
            isLoading: false,
          });
          if (request.status == 200) {
            return navigation.navigate("Login");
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
        break;
    }
  }

  const sendVerification = async () => {
    const phoneProvider = new firebase.auth.PhoneAuthProvider();

    try {
      const verificationId = await phoneProvider.verifyPhoneNumber(
        phone,
        recaptchaVerifier.current
      );

      setVerificationId(verificationId);
      setStage(2);
    } catch (err) {
      return Alert.alert(
        "Error",
        "You should verify the captcha in order to continue!"
      );
    }
  };

  return (
    <AppContainer>
      <AppBar navigation={navigation} title="Ekuber" />
      <ScrollView>
        <MarginAuto>
          <View style={stage != 1 ? { display: "none" } : null}>
            <Text
              style={{
                marginTop: 32,
                fontFamily: "RobotoCondensed-Bold",
                fontSize: 32,
                textAlign: "center",
                color: colors.secondary,
              }}
            >
              Forgot password ?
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

            <AppButton
              variant="primary"
              style={{ marginTop: 16 }}
              text="NEXT"
              onPress={() => resetPassword(stage)}
            />
          </View>

          <View style={stage != 2 ? { display: "none" } : null}>
            <Text
              style={{
                marginTop: 32,
                fontFamily: "RobotoCondensed-Bold",
                fontSize: 24,
                textAlign: "center",
                color: colors.secondary,
              }}
            >
              We have send a six digit verification code to your phone number.
              Please enter the code below.
            </Text>

            <AppTextInput
              placeholder="XXXXXX"
              style={{ marginTop: 16 }}
              value={code}
              onChangeText={(text) => {
                setCode(text);
              }}
            />

            <AppButton
              variant="primary"
              style={{ marginTop: 16 }}
              text="NEXT"
              onPress={() => resetPassword(stage)}
            />
          </View>

          <View style={stage != 3 ? { display: "none" } : null}>
            <Text
              style={{
                marginTop: 32,
                fontFamily: "RobotoCondensed-Bold",
                fontSize: 24,
                textAlign: "center",
                color: colors.secondary,
              }}
            >
              Please enter your new password below.
            </Text>

            <AppTextInput
              style={{ marginTop: 16 }}
              placeholder="New password"
              value={password}
              onChangeText={(text) => {
                setPassword(text);
              }}
            />

            <AppButton
              variant="primary"
              style={{ marginTop: 16 }}
              text="RESET"
              onPress={() => resetPassword(stage)}
            />
          </View>
        </MarginAuto>
      </ScrollView>

      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={firebaseConfig}
      />
    </AppContainer>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({});
