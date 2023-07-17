import { Alert, Platform, ScrollView, StyleSheet, Text } from "react-native";
import React, { useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { CommonActions } from "@react-navigation/native";

import {
  AppContainer,
  AppBar,
  MarginAuto,
  AppTextInput,
  AppSelectDropdown,
  AppButton,
} from "../components";
import { colors } from "../config";
import { useStateValue, actionTypes } from "../context";
import { axios } from "../utils";

const EditProfileScreen = ({ navigation }) => {
  const [state, dispatch] = useStateValue();

  const [firstName, setFirstName] = useState(state.name.split(" ")[0]);
  const [lastName, setLastName] = useState(state.name.split(" ")[1]);
  const [bankName, setBankName] = useState(state.bank_name);
  const [accountHolderName, setAccountHolderName] = useState(
    state.account_holder_name
  );
  const [accountNumber, setAccountNumber] = useState(state.account_number);
  const [avatar, setAvatar] = useState(null);
  const [banks] = useState([
    "Abay Bank",
    "Bank of Abyssinia",
    "Addis International Bank",
    "Amhara Bank",
    "Anbesa Bank",
    "Awash Bank",
    "Brehan Bank",
    "Bunna Bank",
    "Commercial bank of Ethiopia",
    "Cooperative bank of Oromia",
    "Dashen Bank",
    "Debub Global Bank",
    "Enat Bank",
    "Hibret Bank",
    "Nib Bank",
    "Oromia Bank",
    "Wegagen Bank",
    "Zemen Bank",
  ]);

  async function uploadAvatar() {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.cancelled) {
      setAvatar(result);
    }
  }

  async function updateProfile() {
    if (!firstName || firstName === "") {
      return Alert.alert("Error", "First name is required!");
    } else if (!lastName || lastName === "") {
      return Alert.alert("Error", "Last name is required!");
    } else if (!bankName || bankName === "") {
      return Alert.alert("Error", "Bank name is required!");
    } else if (!accountHolderName || accountHolderName === "") {
      return Alert.alert("Error", "Account holder name is required!");
    } else if (!accountNumber || accountNumber === "") {
      return Alert.alert("Error", "Account number is required!");
    } else if (!avatar) {
      return Alert.alert("Error", "Profile picture is required!");
    }

    try {
      dispatch({
        type: actionTypes.SET_LOADING,
        isLoading: true,
      });

      var formData = new FormData();
      formData.append("userId", state.id);
      formData.append("token", state.token);
      formData.append("first_name", firstName);
      formData.append("last_name", lastName);
      formData.append("avatar", {
        uri:
          Platform.OS === "android"
            ? avatar.uri
            : avatar.uri.replace("file://", ""),
        name: `image-${Math.ceil(Math.random() * 1000)}.jpg`,
        type: "image/jpeg",
      });
      formData.append("bank_name", bankName);
      formData.append("account_holder_name", accountHolderName);
      formData.append("account_number", accountNumber);

      const request = await axios.post("/api/user/edit-profile", formData, {
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      });

      dispatch({
        type: actionTypes.SET_LOADING,
        isLoading: false,
      });

      if (request.status == 200) {
        const resetAction = CommonActions.reset({
          index: 1,
          routes: [{ name: "Splash" }],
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
            Edit profile
          </Text>

          <AppTextInput
            style={{ marginTop: 32 }}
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

          <AppSelectDropdown
            data={banks}
            labelStyle={{ marginTop: 16 }}
            setSelectedItem={(selectedItem) => setBankName(selectedItem)}
            defaultButtonText={bankName != "" ? bankName : "Select bank"}
          />

          <AppTextInput
            style={{ marginTop: 16 }}
            placeholder="Account Holder Name"
            value={accountHolderName}
            onChangeText={(text) => {
              setAccountHolderName(text);
            }}
          />

          <AppTextInput
            style={{ marginTop: 16 }}
            placeholder="Account Number"
            value={accountNumber}
            onChangeText={(text) => {
              setAccountNumber(text);
            }}
          />

          <AppButton
            variant="secondary"
            style={{ marginTop: 16 }}
            text={avatar === null ? "UPLOAD AVATAR" : "IMAGE SELECTED"}
            onPress={() => uploadAvatar()}
          />
          <AppButton
            variant="primary"
            style={{ marginTop: 16, marginBottom: 16 }}
            text="UPDATE PROFILE"
            onPress={() => updateProfile()}
          />
        </MarginAuto>
      </ScrollView>
    </AppContainer>
  );
};

export default EditProfileScreen;

const styles = StyleSheet.create({});
