import {
  Alert,
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useState } from "react";

import { AppContainer, AppBar, MarginAuto } from "../components";
import { useStateValue, actionTypes } from "../context";
import { axios } from "../utils";
import { colors } from "../config";

const EkubScreen = ({ navigation }) => {
  const [state, dispatch] = useStateValue();
  const [showWarning, setShowWarning] = useState(false);
  const [rounds, setRounds] = useState([]);

  useEffect(() => {
    if (
      state.bank_name == null ||
      state.account_holder_name == null ||
      state.account_number == null
    ) {
      setShowWarning(true);
    }

    fetchRounds();
  }, []);

  async function fetchRounds() {
    try {
      dispatch({
        type: actionTypes.SET_LOADING,
        isLoading: true,
      });

      const request = await axios.get("/api/rounds");

      if (request.status == 200) {
        dispatch({
          type: actionTypes.SET_LOADING,
          isLoading: false,
        });
        setRounds(request.data);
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

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={{
        marginTop: 16,
        width: "50%",
        // height: 100,
        backgroundColor: "#FFF",
        borderWidth: 0.5,
        borderColor: "#f4f4f4",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onPress={() => {
        let round = parseInt(item.title);
        let current_round = parseInt(state.round);
        let nextRound = null;

        if (current_round == 6) {
          nextRound = 1;
        } else {
          nextRound = current_round + 1;
        }

        if (round != nextRound) {
          return Alert.alert(
            "Error",
            "You need to finish round " + nextRound + " first."
          );
        }

        navigation.navigate("Payment", {
          title: item.title,
          return_amount: item.return_amount,
          deposit_amount: item.deposit_amount,
        });
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontFamily: "RobotoCondensed-Bold",
          color: colors.primary,
          marginTop: 16,
        }}
      >
        Round {item.title}
      </Text>
      <Image
        source={require("../assets/images/ic-wallet.png")}
        style={{ width: 60, height: 60 }}
      />
      <Text
        style={{
          fontSize: 24,
          fontFamily: "RobotoCondensed-Bold",
          color: colors.primary,
          marginBottom: 16,
        }}
      >
        {/* {item.return_amount} BR */}
        2000 BR
      </Text>
    </TouchableOpacity>
  );

  return (
    <AppContainer>
      <AppBar navigation={navigation} title="Ekuber" />

      <MarginAuto>
        {showWarning ? (
          <TouchableOpacity
            style={{
              width: "100%",
              marginTop: 16,
              backgroundColor: "#f4f4f4",
              padding: 8,
              borderRadius: 5,
            }}
            onPress={() => navigation.navigate("EditProfile")}
          >
            <Text
              style={{ fontSize: 16, fontFamily: "RobotoCondensed-Regular" }}
            >
              Action required: You received this message because your account is
              not complete. Click here to complete now.
            </Text>
          </TouchableOpacity>
        ) : null}

        <Text
          style={{
            marginTop: 16,
            fontFamily: "RobotoCondensed-Bold",
            fontSize: 24,
          }}
        >
          Rounds
        </Text>
      </MarginAuto>

      <FlatList
        data={rounds}
        renderItem={renderItem}
        numColumns={2}
        keyExtractor={(id, index) => index.toString()}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        // contentContainerStyle={{ flex: 1 }}
      />
    </AppContainer>
  );
};

export default EkubScreen;

const styles = StyleSheet.create({});
