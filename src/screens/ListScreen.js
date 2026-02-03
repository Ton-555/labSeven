import React, { useEffect, useState } from "react"; // ลบ use ออก
import { StyleSheet, View, Text, FlatList } from "react-native";

const ListScreen = ({ route, navigation }) => {
    const [users, setUser] = useState([]);

    useEffect(() => {
        // 1. เช็คว่ามี params และมี newUser ส่งมาไหม
        if (route.params?.newUser) {
            const incomingUser = route.params.newUser;

            // 2. แก้ username เป็น userName (ให้ตรงกับ RegisterScreen)
            const userExist = users.some((u) => u.userName === incomingUser.userName);

            // 3. ถ้ายังไม่มี user นี้ ให้เพิ่มเข้าไป
            if (!userExist) {
                // 4. แก้ route.param เป็น route.params (เติม s)
                setUser(prev => [incomingUser, ...prev]); 
            }
        }
    }, [route.params?.newUser]);

    const renderUserItem = ({ item }) => {
        return (
            <View style={styles.card}>
                {/* 5. แก้ item.fullname เป็น item.fullName (N ใหญ่ ตามที่ส่งมา) */}
                {/* หมายเหตุ: ค่านี้จะแสดง 'test' ตลอด เพราะหน้า Register คุณผูกช่องกรอกชื่อกับ userName แทน fullName */}
                <Text style={styles.nameText}>ชื่อ: {item.fullName}</Text>
                
                <Text style={styles.roleText}>ตำแหน่ง: {item.role}</Text>
                
                {/* เพิ่มบรรทัดนี้เพื่อดูว่า Username ที่กรอกมาคืออะไร */}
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
                // 6. ควรใส่ keyExtractor เพื่อประสิทธิภาพ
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
    // 7. เพิ่ม Style ที่ขาดหายไป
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