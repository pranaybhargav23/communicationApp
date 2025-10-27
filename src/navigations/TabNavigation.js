import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import UsersScreen from '../screens/UsersScreen';
import SettingScreen from '../screens/SettingScreen';
import Icon from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();
const TabNavigation = () => {
  return (
    <Tab.Navigator 
      initialRouteName='UsersScreen' 
      screenOptions={{
        tabBarActiveTintColor: '#f26535ff',
        tabBarInactiveTintColor: '#8e8e93',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e1e1e1',
          height: 60,
          paddingBottom: 5,
          paddingTop: 5,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }} 
    >
      <Tab.Screen 
        name='UsersScreen' 
        component={UsersScreen} 
        options={{
          headerShown: false,
          tabBarLabel: 'Users',
          tabBarIcon: ({ focused, color, size }) => (
            <Icon 
              name={focused ? 'people' : 'people-outline'} 
              size={size || 24} 
              color={color} 
            />
          ),
        }} 
      />
      <Tab.Screen 
        name='SettingScreen' 
        component={SettingScreen} 
        options={{
          headerShown: false,
          tabBarLabel: 'Settings',
          tabBarIcon: ({ focused, color, size }) => (
            <Icon 
              name={focused ? 'settings' : 'settings-outline'} 
              size={size || 24} 
              color={color} 
            />
          ),
        }} 
      />
    </Tab.Navigator>
  )
}

export default TabNavigation

const styles = StyleSheet.create({})