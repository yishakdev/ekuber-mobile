import {
  StyleSheet,
  Alert,
  FlatList,
  TouchableOpacity,
  Text,
  RefreshControl,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";

import { AppContainer, AppBar, MarginAuto, AppButton } from "../components";
import { axios } from "../utils";
import { useStateValue, actionTypes } from "../context";

const NotificationsScreen = ({ navigation }) => {
  const flatlist = useRef();

  const [, dispatch] = useStateValue();
  const [offset, setOffset] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, []);

  async function fetchNotifications() {
    try {
      dispatch({
        type: actionTypes.SET_LOADING,
        isLoading: true,
      });

      const request = await axios.get("/api/notifications/" + offset);

      if (request.status == 200) {
        dispatch({
          type: actionTypes.SET_LOADING,
          isLoading: false,
        });

        setNotifications([...notifications, ...request.data.rows]);
        setOffset(offset + 20);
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
        width: "100%",
        // shadowColor: "#171717",
        // shadowOffset: { width: -2, height: 4 },
        // shadowOpacity: 0.2,
        // shadowRadius: 5,
        // elevation: 10,
        borderColor: "#CCC",
        borderBottomWidth: 1,
        backgroundColor: "#FFF",
        borderRadius: 5,
        marginTop: 16,
        paddingBottom: 16,
      }}
    >
      <Text style={{ fontSize: 24, fontFamily: "RobotoCondensed-Bold" }}>
        {item.title}
      </Text>
      <Text style={{ fontSize: 16, fontFamily: "RobotoCondensed-Regular" }}>
        {item.content}
      </Text>
    </TouchableOpacity>
  );

  return (
    <AppContainer>
      <AppBar title="Ekuber" navigation={navigation} />

      <MarginAuto>
        <FlatList
          ref={flatlist}
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          onEndReached={() => {
            if (notifications.length >= 20) {
              fetchNotifications();
            }
          }}
          contentContainerStyle={{ flexGrow: 1 }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                setNotifications([]);
                setOffset(0);
                fetchNotifications();
                setRefreshing(false);
              }}
            />
          }
        />
        {/* <AppButton
          text="Load More"
          variant="primary"
          style={{ marginTop: 16 }}
          onPress={() => loadMore()}
        /> */}
      </MarginAuto>
    </AppContainer>
  );
};

export default NotificationsScreen;

const styles = StyleSheet.create({});
