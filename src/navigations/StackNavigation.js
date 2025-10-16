import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreens from '../screens/SplashScreens';
import SignUpScreen from '../screens/SignUpScreen';
import LoginScreen from '../screens/LoginScreen';

const Stack = createNativeStackNavigator();

const StackNavigation = () => {
  return (
    <Stack.Navigator initialRouteName='SplashScreens'>
        <Stack.Screen name='SplashScreens' component={SplashScreens} options={{headerShown:false}} />
        <Stack.Screen name='SignUpScreen' component={SignUpScreen} options={{headerShown:false}} />
        <Stack.Screen name='LoginScreen' component={LoginScreen} options={{headerShown:false}} />   
    </Stack.Navigator>
  )
}

export default StackNavigation

const styles = StyleSheet.create({})