import { Image, StyleSheet, Text, View, Alert, TouchableOpacity } from 'react-native'
import React,{useEffect,useState} from 'react'
import firestore from '@react-native-firebase/firestore';
import { FlatList } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
const UsersScreen = ({navigation}) => {
   const [users, setUsers] = useState([]);
   
    useEffect(()=>{
        getUsers();
        // Temporary: Check all users in database
        checkAllUsers();
    },[])
    
    const checkAllUsers = async() => {
        try {
            console.log('🔍 Checking all users in database...');
            const usersSnapshot = await firestore().collection('users').get();
            console.log('📊 Total users in "users" collection:', usersSnapshot.size);
            
            const UsersSnapshot = await firestore().collection('Users').get();
            console.log('📊 Total users in "Users" collection:', UsersSnapshot.size);
            
            if (usersSnapshot.size === 0 && UsersSnapshot.size === 0) {
                console.log('⚠️ No users found in either collection. Database might be empty.');
            }
        } catch (error) {
            console.log('❌ Error checking users:', error);
        }
    }
    const getUsers = async() =>{
        try {
            console.log('🔍 Getting users...');
            const email = await AsyncStorage.getItem('EMAIL');
            console.log('📧 Current user email:', email);
            
            // Try both 'users' and 'Users' collection names
            firestore().collection('users').where('email','!=',email).get().then(res=>{
                if(!res.empty){
                    const userData = res.docs.map(doc => ({
                        ...doc.data(),
                        id: doc.id // Add document ID as backup key
                    }));
                    setUsers(userData);
                    console.log('✅ Users found:', userData.length);
                    console.log('Users List:', userData);
                } else {
                    console.log('⚠️ No users found in "users" collection');
                    // If no users found in 'users', try 'Users' collection
                    firestore().collection('Users').get().then(res2 => {
                        if(!res2.empty) {
                            const userData = res2.docs.map(doc => ({
                                ...doc.data(),
                                id: doc.id
                            }));
                            setUsers(userData);
                            console.log('✅ Users found in "Users" collection:', userData.length);
                        } else {
                            console.log('⚠️ No users found in either collection');
                            Alert.alert('No Users', 'No other users found in the database');
                        }
                    });
                }
            }).catch(err=>{
                console.log('❌ Error getting users:', err);
                Alert.alert('Error', 'Failed to load users: ' + err.message);
            });
        } catch (error) {
            console.log('❌ Async error:', error);
        }
    }
  return (
    <View style={styles.container}>
        <View style={styles.header}>
            <Text style={styles.title}>RN Firebase Chat App</Text>
        </View>
        <FlatList 
            data={users}
            keyExtractor={(item, index) => item.userId || item.id || index.toString()}
            renderItem={({item}) => (
                <TouchableOpacity style={styles.userCard} onPress={()=>navigation.navigate('Chat',{userName:item.name,userId:item.userId})}>
                    <View style={styles.userAvatar}>
                        <Text style={styles.avatarText}>
                            {item.name ? item.name.charAt(0).toUpperCase() : 'U'}
                        </Text>
                    </View>
                    <View style={styles.userInfo}>
                        <Text style={styles.userName}>{item.name || 'Unknown User'}</Text>
                        <Text style={styles.userEmail}>{item.email || 'No email'}</Text>
                    </View>
                </TouchableOpacity>
            )}
            ListEmptyComponent={() => (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No users found</Text>
                    <Text style={styles.emptySubtext}>Try adding some users first</Text>
                </View>
            )}
            showsVerticalScrollIndicator={false}
        />
    </View>
  )
}

export default UsersScreen

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#f26535ff',
        padding:10
    },
    header:{
        width:'100%',
        height:60,
        justifyContent:'center',
        alignItems:'center',
        borderBottomWidth:1,
        borderBottomColor:'#fff'
    },
    title:{
        fontSize:20,
        fontWeight:'bold',
        color:'#fff'
    },
    userCard:{
        width:'90%',
        alignSelf:'center',
        marginTop:15,
        flexDirection:'row',
        minHeight:70,
        backgroundColor:'#fff',
        borderRadius:10,
        padding:10,
        alignItems:'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    userAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#f26535ff',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    avatarText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
    },
    userInfo: {
        flex: 1,
    },
    userName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 5,
    },
    userEmail: {
        fontSize: 14,
        color: '#666',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#fff',
        opacity: 0.8,
    },
})