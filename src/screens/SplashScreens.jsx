import { StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SplashScreens = ({ navigation }) => {
  useEffect(() => {
    setTimeout(() => {
      checkLogin();
    }, 2000);
  }, []);


  const checkLogin = async () =>{
    const id = await AsyncStorage.getItem('USERID');
    if(id){
      navigation.replace('TabNavigation');
    }else{
      navigation.replace('SignUpScreen');
    }
  }
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>{'Firebase Chat \n App'}</Text>
    </View>
  );
};

export default SplashScreens;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f26535ff',
  },
  logo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
});
