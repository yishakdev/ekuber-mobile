import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import {
  SplashScreen,
  NotificationsScreen,
  LoginScreen,
  RegisterScreen,
  ForgotPassword,
  WaitingForApproval,
  ProfileScreen,
  EditProfileScreen,
  PaymentScreen,
} from "../screens";

import TabNavigator from "./TabNavigator";

const RootStack = createNativeStackNavigator();

const RootNavigator = () => {
  return (
    <RootStack.Navigator
      initialRouteName="Splash"
      screenOptions={{ headerShown: false }}
    >
      <RootStack.Screen name="Splash" component={SplashScreen} />
      <RootStack.Screen name="Notifications" component={NotificationsScreen} />
      <RootStack.Screen name="Login" component={LoginScreen} />
      <RootStack.Screen name="Register" component={RegisterScreen} />
      <RootStack.Screen name="ForgotPassword" component={ForgotPassword} />
      <RootStack.Screen
        name="WaitingForApproval"
        component={WaitingForApproval}
      />
      <RootStack.Screen name="Profile" component={ProfileScreen} />
      <RootStack.Screen name="EditProfile" component={EditProfileScreen} />
      <RootStack.Screen name="Payment" component={PaymentScreen} />
      <RootStack.Screen name="Main" component={TabNavigator} />
    </RootStack.Navigator>
  );
};

export default RootNavigator;
