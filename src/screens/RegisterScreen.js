import { StatusBar } from 'expo-status-bar';
import  React, { act, useState, useReducer, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import InputBar from './InputBar';

const formReducer = ( state, action) => {
  switch (action.type) {
    case "UPDATE_FIELD":
      return {...state, [action.field]: action.value, error: ''}

    case "VALIDATE_AND_SUBMIT":
      console.log("Current State:", JSON.stringify(state, null, 2));
      if (!state.fullName || !state.email || !state.role || !state.userName || !state.phoneNumber|| !state.password || !state.confirmPassword){
         Alert.alert("กรุณากรอกข้อมูลให้ครบถ้วน")
        return{...state, error:"กรุณากรอกข้อมูลให้ครบถ้วน"}
      }

      if (state.password.length < 6){
        Alert.alert("รหัสผ่านของคุณสั้นเกินไป")
        return{...state, error:"รหัสผ่านของคุณสั้นเกินไป"}
      }

      if (state.password !== state.confirmPassword){
        Alert.alert("รหัสผ่านของคุณไม่ตรงกัน")
        return{...state, error:"รหัสผ่านของคุณไม่ตรงกัน"}
      } 
  
      Alert.alert("ส่งข้อมูลเรียบร้อย")
      return { ...state, error: '', isSuccess: true };

    case "RESET":
       return { ...state, isSuccess: false };   

    default:
      return state
  }
}

const RegisterScreen = ({ navigation }) => {
  const [state, dispath] = useReducer(formReducer, {
    fullName:'', email:'', role:'Programmer', userName:'', phoneNumber:'', password:'', confirmPassword:'',error:'', isSuccess: false
  })
  
  useEffect(() => {
    if (state.isSuccess) {
      Alert.alert("สำเร็จ", "ส่งข้อมูลเรียบร้อย", [
        {
          text: "ตกลง",
          onPress: () => {
             navigation.navigate('List', { newUser: state }); 
             dispath({ type: 'RESET' });
          }
        }
      ]);
    }
  }, [state.isSuccess, navigation]); 
  
  return(
    <View style = {styles.container}>
      <Text style = {styles.headerLabel}>ลงทะเบียน</Text>
      <View>
        <Text style = {styles.label}>ชื่อผู้ใช้</Text>
        <TextInput
          style={styles.input}
          placeholder='กรอกชื่อผู้ใช้'
          onChangeText={(text) => dispath({type:'UPDATE_FIELD', field:'userName', value:text})}
        />
      </View>  

      <View>
        <Text style = {styles.label}>ชื่อ-นามสกุล</Text>
        <TextInput
          style={styles.input}
          placeholder='ชื่อ นามสกุล'
          onChangeText={(text) => dispath({type:'UPDATE_FIELD', field:'fullName', value:text})}
        />
      </View>
   
      <View>
        <Text style = {styles.label}>เบอร์โทรศัพท์</Text>
        <TextInput
          style={styles.input}
          placeholder='เบอร์โทรศัพท์'
          onChangeText={(text) => dispath({type:'UPDATE_FIELD', field:'phoneNumber', value:text})}       
        />
      </View>
  
      <View>
        <Text style = {styles.label}>ตำแหน่ง</Text>      
        <View style={styles.rolecontainer}>
          <Picker 
            selectedValue={state.role} 
            onValueChange={(value) => dispath({type:'UPDATE_FIELD', field:'role', value:value})}
          >
            <Picker.Item label='Programmer' value='Programmer'/>
            <Picker.Item label='Tester' value='Tester'/> 
          </Picker>
        </View>
      </View>
      
      <View>
        <Text style = {styles.label}>อีเมล</Text>
        <TextInput
          style={styles.input}
          placeholder='อีเมล'
          onChangeText={(text) => dispath({type:'UPDATE_FIELD', field:'email', value:text})}
        />
      </View>

      <View>
        <Text style = {styles.label}>รหัสผ่าน</Text>
        <TextInput
          style={styles.input}
          placeholder='รหัสผ่าน'
          onChangeText={(text) => dispath({type:'UPDATE_FIELD', field:'password', value:text})}        
        />
      </View>

      <View>
        <Text style = {styles.label}>ยืนยันรหัสผ่าน</Text>
        <TextInput
          style={styles.input}
          placeholder='ยืนยันรหัสผ่าน'
          onChangeText={(text) => dispath({type:'UPDATE_FIELD', field:'confirmPassword', value:text})}
        />
      </View>

      <TouchableOpacity 
        style={styles.button}
        onPress={
          () => dispath({
            type:'VALIDATE_AND_SUBMIT'
          })
        }   
      >
        <Text style = {{fontSize:19}}>ยืนยัน</Text> 
      </TouchableOpacity>
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  headerLabel:{
    paddingTop:5,
    fontSize:36,
    fontWeight:'bold'
  },
  label:{
    fontSize:24,
    fontWeight:'bold'
  },
  input:{
    width:300,
    height:50,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'grey',
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor:'lightyellow'
  },
  button:{
    width:125,
    height:50,
    backgroundColor:'lightsalmon',
    justifyContent:'center',
    alignItems:'center',
    borderRadius:10,    
  },
  rolecontainer:{
    width:300,
    height:50,
    backgroundColor:'lightyellow',
    borderRadius:10,
    borderWidth:1,
    borderColor:'grey',
    justifyContent:'center',
    overflow:'hidden'
  }
});

export default RegisterScreen
