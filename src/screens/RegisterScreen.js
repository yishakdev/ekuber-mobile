import {
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
  Alert,
  View,
  Linking,
} from "react-native";
import React, { useRef, useState } from "react";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import { API_BASE_URL, firebaseConfig } from "../config";
import firebase from "firebase/compat/app/";
import * as ImagePicker from "expo-image-picker";
import { CommonActions } from "@react-navigation/native";

import {
  AppBar,
  AppContainer,
  MarginAuto,
  AppTextInput,
  AppPhoneInput,
  AppButton,
  AppSelectDropdown,
} from "../components";
import { colors } from "../config";
import { useStateValue, actionTypes } from "../context";
import { axios } from "../utils";

const RegisterScreen = ({ navigation }) => {
  const phoneInput = useRef();
  const recaptchaVerifier = useRef(null);
  const [, dispatch] = useStateValue();

  const [stage, setStage] = useState(1);
  const [verificationId, setVerificationId] = useState(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState();
  const [value, setValue] = useState();
  const [password, setPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [code, setCode] = useState("");
  const [banks, setBanks] = useState([]);
  const [selectedBank, setSelectedBank] = useState(null);
  const [receipt, setReceipt] = useState(null);

  function register() {
    if (firstName === "") {
      return Alert.alert("Error", "First name is required!");
    } else if (lastName === "") {
      return Alert.alert("Error", "Last name is required!");
    } else {
      const checkValid = phoneInput.current?.isValidNumber(value);

      if (!checkValid) {
        return Alert.alert("Error", "Please enter a valid phone number!");
      } else if (password === "") {
        return Alert.alert("Error", "Password is required!");
      } else if (password.length < 8) {
        return Alert.alert(
          "Error",
          "Password must be at least 8 characters long!"
        );
      } else {
        checkPhoneAndReferralCode();
      }
    }
  }

  async function checkPhoneAndReferralCode() {
    try {
      dispatch({
        type: actionTypes.SET_LOADING,
        isLoading: true,
      });

      const request = await axios.post(
        "/api/user/check-phone-and-referral-code",
        {
          referral_code: referralCode,
          phone: phone,
        }
      );

      if (request.status == 200) {
        dispatch({
          type: actionTypes.SET_LOADING,
          isLoading: false,
        });
        setOtp();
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

  async function setOtp() {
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
  }

  async function verify() {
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
      .then(async () => {
        fetchBanks();
      })
      .catch((err) => {
        Alert.alert("Error", "Invalid Code!");
      });
  }

  async function fetchBanks() {
    try {
      dispatch({
        type: actionTypes.SET_LOADING,
        isLoading: true,
      });

      const request = await axios.get("/api/banks");

      if (request.status == 200) {
        dispatch({
          type: actionTypes.SET_LOADING,
          isLoading: false,
        });
        setBanks(request.data);
        setStage(3);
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

  async function uploadReceipt() {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      setReceipt(result);
    }
  }

  async function pay() {
    if (selectedBank === null) {
      return Alert.alert("Error", "Please choose a bank first!");
    } else if (receipt === null) {
      return Alert.alert("Error", "Please upload a valid receipt!");
    }

    try {
      dispatch({
        type: actionTypes.SET_LOADING,
        isLoading: true,
      });

      var formData = new FormData();
      formData.append("first_name", firstName);
      formData.append("last_name", lastName);
      formData.append("phone", phone);
      formData.append("referred_by", referralCode);
      formData.append("password", password);
      formData.append("receipt", {
        uri:
          Platform.OS === "android"
            ? receipt.uri
            : receipt.uri.replace("file://", ""),
        name: `image-${Math.ceil(Math.random() * 1000)}.jpg`,
        type: "image/jpeg",
      });

      const request = await axios.post("/api/user/create-user", formData, {
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      });

      dispatch({
        type: actionTypes.SET_LOADING,
        isLoading: false,
      });

      if (request.status == 201) {
        // Alert.alert("Error", "", request.data.message);
        const resetAction = CommonActions.reset({
          index: 1,
          routes: [{ name: "WaitingForApproval" }],
        });
        return navigation.dispatch(resetAction);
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
        <View style={stage != 1 ? { display: "none" } : null}>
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
              Create an account
            </Text>

            <AppTextInput
              style={{ marginTop: 16 }}
              placeholder="First name"
              value={firstName}
              onChangeText={(text) => {
                setFirstName(text);
              }}
            />
            <AppTextInput
              style={{ marginTop: 16 }}
              placeholder="Last name"
              value={lastName}
              onChangeText={(text) => {
                setLastName(text);
              }}
            />
            <AppPhoneInput
              refs={phoneInput}
              containerStyle={{ marginTop: 16 }}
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
            <AppTextInput
              style={{ marginTop: 16 }}
              placeholder="Referral code (Optional)"
              value={referralCode}
              onChangeText={(text) => {
                setReferralCode(text);
              }}
            />

            <AppButton
              style={{ marginTop: 16 }}
              variant="primary"
              text="REGISTER"
              onPress={() => register()}
            />

            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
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
                Already have an account? Login
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                Linking.canOpenURL(API_BASE_URL + "/terms-and-conditions").then(
                  (supported) => {
                    if (supported) {
                      Linking.openURL(API_BASE_URL + "/terms-and-conditions");
                    }
                  }
                );
              }}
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
                By registering You agree to our terms and conditions.
              </Text>
            </TouchableOpacity>
          </MarginAuto>
        </View>
      </ScrollView>

      <ScrollView>
        <View style={stage != 2 ? { display: "none" } : null}>
          <MarginAuto>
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
              style={{ marginTop: 16 }}
              placeholder="XXXXXX"
              value={code}
              onChangeText={(text) => {
                setCode(text);
              }}
            />
            <AppButton
              variant="primary"
              style={{ marginTop: 16, marginBottom: 16 }}
              text="VERIFY"
              onPress={() => verify()}
            />
          </MarginAuto>
        </View>
      </ScrollView>

      <ScrollView>
        <View style={stage != 3 ? { display: "none" } : null}>
          <MarginAuto>
            <Text
              style={{
                fontSize: 16,
                marginTop: 16,
                textAlign: "center",
                fontFamily: "RobotoCondensed-Regular",
              }}
            >
              In order to access Ekuber each user must pay ETB 400 registration
              fee to acquire digital book with unique ID number. Use the
              following information to pay to Ekuber.
            </Text>

            <Text
              style={{
                fontSize: 24,
                marginTop: 16,
                // textAlign: "center",
                fontFamily: "RobotoCondensed-Bold",
              }}
            >
              Select a bank
            </Text>
            <Text
              style={{
                fontFamily: "RobotoCondensed-Regular",
                color: "#666",
              }}
            >
              You can pay by mobile banking / internet banking or cash deposit
            </Text>

            <AppSelectDropdown
              data={banks.map(function (item) {
                return item.bank_name;
              })}
              setSelectedItem={(selectedItem) => {
                // var data = banks;
                // var index = -1;
                // var val = selectedItem;
                // var filteredObj = data.find(function (item, i) {
                //   if (item.bank_name === val) {
                //     index = i;
                //     return i;
                //   }
                // });

                var newArray = banks.filter(function (el) {
                  return el.bank_name <= selectedItem;
                });

                setSelectedBank(newArray.slice(-1)[0]);
              }}
            />

            <View
              style={{
                backgroundColor: "#FFF",
                elevation: 10,
                marginTop: 16,
                paddingBottom: 16,
              }}
            >
              <Text
                style={{
                  marginTop: 16,
                  marginLeft: 16,
                  fontSize: 24,
                  fontFamily: "RobotoCondensed-Bold",
                }}
              >
                Payment Details
              </Text>

              {selectedBank !== null ? (
                <>
                  <Text
                    style={{
                      marginTop: 8,
                      marginLeft: 16,
                      fontFamily: "RobotoCondensed-Regular",
                      fontSize: 16,
                    }}
                  >
                    Amount: 400 Birr
                  </Text>
                  <Text
                    style={{
                      marginTop: 8,
                      marginLeft: 16,
                      fontFamily: "RobotoCondensed-Regular",
                      fontSize: 16,
                    }}
                  >
                    Bank Name: {selectedBank.bank_name}
                  </Text>
                  <Text
                    style={{
                      marginTop: 8,
                      marginLeft: 16,
                      fontFamily: "RobotoCondensed-Regular",
                      fontSize: 16,
                    }}
                  >
                    Account Holder Name: {selectedBank.account_holder_name}
                  </Text>
                  <Text
                    style={{
                      marginTop: 8,
                      // marginBottom: 16,
                      marginLeft: 16,
                      fontFamily: "RobotoCondensed-Regular",
                      fontSize: 16,
                    }}
                  >
                    Account Number: {selectedBank.account_number}
                  </Text>
                </>
              ) : (
                <Text
                  style={{
                    marginTop: 16,
                    marginLeft: 16,
                    fontFamily: "RobotoCondensed-Regular",
                    color: "#999",
                  }}
                >
                  Please select a bank to see the payment details.
                </Text>
              )}
            </View>

            <AppButton
              variant="primary"
              text={receipt === null ? "Upload Receipt" : "Image Selected"}
              style={{ marginTop: 16 }}
              onPress={() => uploadReceipt()}
            />
            <AppButton
              variant="primary"
              text="Pay"
              style={{ marginTop: 16 }}
              onPress={() => pay()}
            />
          </MarginAuto>
        </View>
      </ScrollView>

      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={firebaseConfig}
      />
    </AppContainer>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({});
