import {
  Alert,
  StyleSheet,
  Image,
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";

import { AppContainer, AppBar, MarginAuto } from "../components";

import { useStateValue, actionTypes } from "../context";
import { axios } from "../utils";
import { useEffect } from "react";
import { API_BASE_URL } from "../config";

const StockScreen = ({ navigation }) => {
  const [, dispatch] = useStateValue();
  const [offset, setOffset] = useState(0);
  const [stocks, setStocks] = useState([]);

  useEffect(() => {
    fetchStocks();
  }, []);

  async function fetchStocks() {
    try {
      dispatch({
        type: actionTypes.SET_LOADING,
        isLoading: true,
      });

      const request = await axios.get("/api/stock-options/" + offset);

      if (request.status == 200) {
        dispatch({
          type: actionTypes.SET_LOADING,
          isLoading: false,
        });

        setStocks([...stocks, ...request.data.rows]);
        setOffset(offset + 10);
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
        backgroundColor: "#FFF",
        borderWidth: 0.5,
        borderColor: "#f4f4f4",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onPress={() =>
        Alert.alert(
          "Warning",
          "You need to reach round 6 in order to access stock options. If you have already reached round six please contact us using: info@ekuberinc.com."
        )
      }
    >
      <Image
        style={{
          width: "100%",
          height: 100,
        }}
        source={{
          uri: API_BASE_URL + "/public/uploads/stock/" + item.image,
        }}
      />

      <Text
        style={{
          textAlign: "center",
          marginTop: 8,
          fontSize: 16,
          fontFamily: "RobotoCondensed-Bold",
        }}
      >
        {item.title}
      </Text>

      <Text
        style={{
          marginTop: 8,
          marginBottom: 8,
          fontSize: 14,
          fontFamily: "RobotoCondensed-Regular",
        }}
      >
        {item.description}
      </Text>
    </TouchableOpacity>
  );

  return (
    <AppContainer>
      <AppBar navigation={navigation} title="Ekuber" />
      <MarginAuto>
        {stocks.length == 0 ? (
          <View
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              source={require("../assets/images/img-no-data.png")}
              style={{
                resizeMode: "center",
                width: "100%",
                height: 150,
              }}
            />

            <Text
              style={{
                fontSize: 16,
                fontFamily: "RobotoCondensed-Regular",
              }}
            >
              No Stock Options Available For The Moment.
            </Text>
          </View>
        ) : (
          <View style={{ marginBottom: 90 }}>
            <FlatList
              data={stocks}
              renderItem={renderItem}
              numColumns={2}
              keyExtractor={(id, index) => index.toString()}
              columnWrapperStyle={{ justifyContent: "space-between" }}
              onEndReached={() => {
                if (stocks.length >= 10) {
                  setOffset(offset + 10);
                  fetchStocks();
                }
              }}
            />
          </View>
        )}
      </MarginAuto>
    </AppContainer>
  );
};

export default StockScreen;

const styles = StyleSheet.create({});
