import {
  StyleSheet,
  Text,
  TextInput,
  View,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import React, { useState } from 'react';
import uuid from 'react-native-uuid';
import firestore from '@react-native-firebase/firestore';

const { width, height } = Dimensions.get('window');

const SignUpScreen = ({navigation}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const regiteredUser = () => {
    // Basic validation
    if (!name || !email || !password || !mobile) {
      console.log('Please fill all fields');
      return;
    }

    if (password !== confirmPassword) {
      console.log('Passwords do not match');
      return;
    }

    try {
      const userId = uuid.v4();
      console.log('Creating user with ID:', userId);
      
      firestore().collection('users').doc(userId).set({
          name: name,
          email: email,
          password: password,
          mobile: mobile,
          userId: userId,
          createdAt: firestore.FieldValue.serverTimestamp()
      }).then(res => {
          console.log('✅ User added successfully!');
            setName('');
            setEmail('');
            setMobile('');
            setPassword('');
            setConfirmPassword('');
            navigation.replace('LoginScreen');
      }).catch(err => {
          console.log('❌ Error adding user:', err);
      });
    } catch (error) {
      console.log('❌ Unexpected error:', error);
    }
  }
    
  return (
    <View style={styles.container}>
      <Text style={styles.signupTxt}>Sign Up</Text>
      <TextInput
        placeholder="Enter Name"
        style={[styles.inputName, { marginTop: 50 }]}
        value={name}
        onChangeText={text => setName(text)}    
      />
      <TextInput
        placeholder="Enter Email"
        style={[styles.inputName, { marginTop: 20 }]}
        value={email}
        onChangeText={text => setEmail(text)}

      />
      <TextInput
        placeholder="Enter Mobile"
        style={[styles.inputName, { marginTop: 20 }]}
        keyboardType='numeric'
        value={mobile}
        onChangeText={text => setMobile(text)}
      />
      <TextInput
        placeholder="Enter Password"
        style={[styles.inputName, { marginTop: 20 }]}
        secureTextEntry={true}
        value={password}
        onChangeText={text => setPassword(text)}
      />
      <TextInput
        placeholder="Enter Confirm Password"
        style={[styles.inputName, { marginTop: 20 }]}
        secureTextEntry={true}
        value={confirmPassword}
        onChangeText={text => setConfirmPassword(text)}

      />
      <TouchableOpacity style={styles.signupBtn} onPress ={regiteredUser}>
        <Text style={styles.signupBtnTxt}>Sign Up</Text>
      </TouchableOpacity>
      <Text onPress={() => navigation.navigate('LoginScreen')} style={styles.orLogin}>Or Login</Text>
    </View>
  );
};

export default SignUpScreen;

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
