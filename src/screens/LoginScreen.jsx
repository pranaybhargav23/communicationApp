import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => { 
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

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

      <TouchableOpacity style={styles.signupBtn}>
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
