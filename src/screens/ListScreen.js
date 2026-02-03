import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text, FlatList } from "react-native";

const ListScreen = ({ route, navigation }) => {

    const [users, setUser] = useState([]);

    useEffect(() => {
        if (route.params?.newUser) {
            setUser(prevUsers => [...prevUsers, route.params.newUser]);
            navigation.setParams({ newUser: null }); 
        }
    }, [route.params?.newUser]);
    
    const renderUserItem = ({ item }) => {
        return (
            <View style={styles.card}>
                <Text style={styles.nameText}>ชื่อ: {item.fullName}</Text>
                <Text style={styles.roleText}>ตำแหน่ง: {item.role}</Text>
                <Text>Username: {item.userName}</Text> 
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>ListScreen</Text>
            <FlatList
                data={users}
                renderItem={renderUserItem}
                keyExtractor={(item, index) => index.toString()}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'lightsalmon',
        padding: 20,
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
        color: 'white'
    },
    card: {
        backgroundColor: 'white',
        padding: 15,
        marginBottom: 10,
        borderRadius: 10,
        elevation: 3,
    },
    nameText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    roleText: {
        fontSize: 16,
        color: 'gray',
    }
});

export default ListScreen;