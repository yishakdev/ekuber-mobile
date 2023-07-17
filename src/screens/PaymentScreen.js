import { Alert, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import * as ImagePicker from "expo-image-picker";
import LottieView from "lottie-react-native";

import {
  AppContainer,
  AppBar,
  MarginAuto,
  AppSelectDropdown,
  AppButton,
} from "../components";
import { useStateValue, actionTypes } from "../context";
import { axios } from "../utils";

const PaymentScreen = ({ route, navigation }) => {
  const [state, dispatch] = useStateValue();
  const { title, deposit_amount, return_amount } = route.params;

  const [isLoading, setIsLoading] = useState(false);
  const [banks, setBanks] = useState([]);
  const [selectedBank, setSelectedBank] = useState(null);
  const [receipt, setReceipt] = useState(null);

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

  async function pay() {
    try {
      setIsLoading(true);

      var formData = new FormData();
      formData.append("userId", state.id);
      formData.append("token", state.token);
      formData.append("receipt", {
        uri:
          Platform.OS === "android"
            ? receipt.uri
            : receipt.uri.replace("file://", ""),
        name: `image-${Math.ceil(Math.random() * 1000)}.jpg`,
        type: "image/jpeg",
      });
      formData.append("round", title);
      formData.append("amount", deposit_amount);

      const request = await axios.post("/api/pay", formData, {
        headers: {
          Accept: "application/json",
          "Content-Type": "multipart/form-data",
        },
      });

      setIsLoading(false);

      if (request.status == 201) {
        return Alert.alert("Message", request.data.message);
      }
    } catch (err) {
      setIsLoading(false);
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

  useEffect(() => {
    fetchBanks();
  }, []);

  return (
    <AppContainer>
      {isLoading == true ? (
        <LottieView
          autoPlay
          loop
          source={require("../assets/animations/speen_wheel.json")}
          style={{ flex: 1 }}
        />
      ) : (
        <>
          <AppBar navigation={navigation} title="Ekuber" />

          <MarginAuto>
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
                    Amount: {deposit_amount}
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
        </>
      )}
    </AppContainer>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({});
