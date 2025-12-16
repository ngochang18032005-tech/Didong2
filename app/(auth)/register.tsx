import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { router, Stack } from "expo-router";

export default function RegisterScreen() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [confirmPass, setConfirmPass] = useState("");

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                <View style={styles.box}>
                    <Text style={styles.title}>✨ Đăng ký</Text>

                    <TextInput
                        placeholder="👤 Họ và tên"
                        value={name}
                        onChangeText={setName}
                        style={styles.input}
                        placeholderTextColor="#999"
                    />

                    <TextInput
                        placeholder="📧 Email"
                        value={email}
                        onChangeText={setEmail}
                        style={styles.input}
                        placeholderTextColor="#999"
                    />

                    <TextInput
                        placeholder="🔒 Mật khẩu"
                        secureTextEntry
                        value={pass}
                        onChangeText={setPass}
                        style={styles.input}
                        placeholderTextColor="#999"
                    />

                    <TextInput
                        placeholder="🔑 Nhập lại mật khẩu"
                        secureTextEntry
                        value={confirmPass}
                        onChangeText={setConfirmPass}
                        style={styles.input}
                        placeholderTextColor="#999"
                    />

                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>🎉 Đăng ký</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => router.push("/(auth)/login")}>
                        <Text style={styles.link}>💎 Đã có tài khoản? Đăng nhập</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#E3F2FD", // Nền xanh dương pastel nhạt
    },
    box: {
        width: "85%",
        backgroundColor: "#FFFFFF", // Nền trắng tinh khiết
        padding: 25,
        borderRadius: 20,
        elevation: 8,
        borderColor: "#90CAF9", // Viền xanh pastel
        borderWidth: 2,
        shadowColor: "#64B5F6",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 20,
        color: "#1976D2", // Xanh dương đậm
    },
    input: {
        width: "100%",
        borderWidth: 1.5,
        borderColor: "#90CAF9", // Viền xanh pastel
        backgroundColor: "#F5FAFF", // Nền trắng xanh nhạt
        color: "#333333", // Text xám đen
        padding: 12,
        borderRadius: 12,
        marginBottom: 15,
        fontSize: 15,
    },
    button: {
        backgroundColor: "#42A5F5", // Xanh dương pastel
        padding: 15,
        borderRadius: 12,
        marginTop: 10,
        elevation: 5,
        shadowColor: "#42A5F5",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    buttonText: {
        textAlign: "center",
        color: "#FFFFFF", // Text trắng
        fontWeight: "bold",
        fontSize: 16,
    },
    link: {
        marginTop: 15,
        color: "#1976D2", // Xanh dương đậm
        textAlign: "center",
        fontSize: 15,
    },
});