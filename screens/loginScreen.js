import { useEffect, useState } from "react";
import { Text, TextInput, View ,StyleSheet, Button} from "react-native";
import { signInWithEmailAndPassword , onAuthStateChanged} from "firebase/auth";
import auth from '../services/firebaseAuth'


export default function loginScreen({navigation}){
     const [email, setEmail] = useState('');
     const [password, setPassword] = useState('');
     const [error, setError] = useState('');

    const checkIfLoggedIn = () => {
         onAuthStateChanged(auth,(user) =>{
           if(user) {
             navigation.navigate('Dashboard')
           }
        })
    }

    useEffect(() => {
        checkIfLoggedIn()
    },[])


     const handlelogin = () => {
        setError('');
        signInWithEmailAndPassword(auth,email,password)
        .then((userCresentials) => {
            const user =  userCresentials.user;
            console.log(user)
            navigation.navigate('Dashboard')


        })
        .catch((error) => {
            setError(error.message)
        }) 

     }

     const goToRegister = () => {
        navigation.navigate('Register')
     }

    return <View style={{flex:1, justifyContent:"center", alignItems:"center"}}>
        <Text style={{fontSize: 20, fontWeight: "bold"}}>login</Text>
        <TextInput
               onChangeText={setEmail}
               placeholder="Email"
               style={styles. textInput}
        />
        <TextInput
               onChangeText={setPassword}
               placeholder="password"
               secureTextEntry
               style={styles . textInput}
        />
        <Button title="login"  onPress={handlelogin} />
        {error && <Text style={{color:"red"}}>{error}
        </Text>}
        <Text onPress={goToRegister} style={{marginVertical:10}}>
            Create an account? Register here
        </Text>
    </View>
}


const styles = StyleSheet.create({
    textInput:{
        borderWidth: 1,
        borderColor:"gray",
        width:200,
        marginVertical:10,
        paddingHorizontal:8
    }
})