import { Image } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Tab = createBottomTabNavigator();

import { StockScreen, EkubScreen, OwnershipScreen } from "../screens";

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          color: "#FF003D",
        },
      }}
      initialRouteName="Ekub"
    >
      <Tab.Screen
        name="Stock"
        component={StockScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={
                  !focused
                    ? require("../assets/images/ic-stock.png")
                    : require("../assets/images/ic-stock.png")
                }
                style={{ width: 25, height: 25 }}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="Ekub"
        component={EkubScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={
                  !focused
                    ? require("../assets/images/ic-home.png")
                    : require("../assets/images/ic-home.png")
                }
                style={{ width: 25, height: 25 }}
              />
            );
          },
        }}
      />
      <Tab.Screen
        name="Ownership"
        component={OwnershipScreen}
        options={{
          tabBarIcon: ({ focused }) => {
            return (
              <Image
                source={
                  !focused
                    ? require("../assets/images/ic-key.png")
                    : require("../assets/images/ic-key.png")
                }
                style={{ width: 25, height: 25 }}
              />
            );
          },
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigator;
