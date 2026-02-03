import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import RegisterScreen from './src/screens/RegisterScreen';
import ListScreen from './src/screens/ListScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'

const Stack = createNativeStackNavigator()
const Tab = createBottomTabNavigator()

const App = () => {
  return(
    <NavigationContainer>
      <Tab.Navigator screenOptions={({route}) => ({
        tabBarIcon: ({focused, color, size}) => {
          let iconName;
          if (route.name === 'Register'){
            iconName = focused? "person-add" :"person-add-outline"
          } else if (route.name === 'List'){
            iconName = focused? "people" : "people-outline"
          }
          return <Ionicons name={iconName} size={size} color={color}/>
        },
        tabBarActiveTintColor:'#4A98E2',
        tabBarInactiveTintColor:'grey',
        
        tabBarStyle: {
          paddingBottom:20,
          height:60,
          borderTopLeftRadius:30,
          backgroundColor:'white',
          position:'absolute',
          elevation:10
        }
      })}>
        <Tab.Screen
          name='Register'
          component={RegisterScreen}
          options={{
            title:'Sign up'
          }}
        />
        <Tab.Screen
          name='List'
          component={ListScreen}
          options={{
            title:'Company'
          }}
        />

      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default App
