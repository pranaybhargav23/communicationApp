import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Dimensions,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import firestore from '@react-native-firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => { 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const loginUser = () => {
    firestore().collection('users')
      .where('email', '==', email)
      .where('password', '==', password)
        .get()
        .then(res => {
            if (!res.empty) {
                console.log('✅ Login successful!');
                 console.log('User Data:', res.docs[0].data());
                 goToNext(res.docs[0].data().name, res.docs[0].data().email, res.docs[0].data().userId);
                 setEmail('');
                 setPassword('');
            } else {
                console.log('❌ Invalid email or password');
            }
        })
        .catch(err => {
            console.log('❌ Error during login:', err);
            Alert.alert('An error occurred. Please try again.');
        });
  }
 
  const goToNext = async(name, email,userId ) => {
    await AsyncStorage.setItem('NAME', name);
    await AsyncStorage.setItem('EMAIL', email);
    await AsyncStorage.setItem('USERID', userId);
    navigation.replace('MainScreen');
  }
  return (
    <View style={styles.container}>
      <Text style={styles.signupTxt}>Login</Text>

      <TextInput
        placeholder="Enter Email"
        style={[styles.inputName, { marginTop: 20 }]}
        value={email}
        onChangeText={text => setEmail(text)}
      />

      <TextInput
        placeholder="Enter Password"
        style={[styles.inputName, { marginTop: 20 }]}
        secureTextEntry={true}
        value={password}
        onChangeText={text => setPassword(text)}
      />

      <TouchableOpacity style={styles.signupBtn} onPress={loginUser}>
        <Text style={styles.signupBtnTxt}>Login</Text>
      </TouchableOpacity>
      <Text onPress={() => navigation.goBack()} style={styles.orLogin}>
        Or Sign Up
      </Text>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  signupTxt: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 100,
  },
  inputName: {
    width: '90%',
    height: 50,
    borderWidth: 1,
    borderColor: '#000',
    alignSelf: 'center',
    marginTop: 50,
    borderRadius: 10,
    paddingLeft: 15,
    alignSelf: 'center',
    fontSize: 18,
  },
  signupBtn: {
    width: '90%',
    height: 50,
    backgroundColor: '#f26535ff',
    justifyContent: 'center',
    alignItems: 'center',
    birderRadius: 10,
    alignSelf: 'center',
    marginTop: 30,
    borderRadius: 10,
  },
  signupBtnTxt: {
    fontSize: 20,
    marginTop: 5,
    fontWeight: 'bold',
    color: '#fff',
  },
  orLogin: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
    textDecorationLine: 'underline',
  },
});
