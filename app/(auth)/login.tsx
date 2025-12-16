import { router, Stack } from "expo-router";
import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";

export default function LoginScreen() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                {/* BANNER - THÊM VÀO ĐÂY */}
                <View style={styles.bannerContainer}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80' }}
                        style={styles.bannerImage}
                        resizeMode="cover"
                    />
                    <View style={styles.bannerOverlay}>
                        <Text style={styles.bannerTitle}>💎 LUXURY JEWELRY</Text>
                        <Text style={styles.bannerSubtitle}>Trang Sức Cao Cấp</Text>
                    </View>
                </View>

                <View style={styles.box}>
                    <Text style={styles.title}>💎 Đăng nhập</Text>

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
                        value={password}
                        onChangeText={setPassword}
                        style={styles.input}
                        placeholderTextColor="#999"
                    />

                    {/* NÚT QUÊN MẬT KHẨU */}
                    <TouchableOpacity
                        style={styles.forgotPassword}
                        onPress={() => router.push("/(auth)/forgot-password")}
                    >
                        <Text style={styles.forgotText}>❓ Quên mật khẩu?</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.buttonText}>✨ Đăng nhập</Text>
                    </TouchableOpacity>

                    <TouchableOpacity onPress={() => router.push("/(auth)/register")}>
                        <Text style={styles.link}>📝 Chưa có tài khoản? Đăng ký</Text>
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
        backgroundColor: "#E3F2FD",
    },
    // STYLES CHO BANNER - THÊM VÀO ĐÂY
    bannerContainer: {
        width: "100%",
        height: 200,
        position: "relative",
        marginBottom: 20,
    },
    bannerImage: {
        width: "100%",
        height: "100%",
    },
    bannerOverlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(25, 118, 210, 0.7)", // Overlay xanh dương trong suốt
        justifyContent: "center",
        alignItems: "center",
    },
    bannerTitle: {
        fontSize: 32,
        fontWeight: "bold",
        color: "#FFFFFF",
        textShadowColor: "rgba(0, 0, 0, 0.3)",
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 4,
    },
    bannerSubtitle: {
        fontSize: 16,
        color: "#FFFFFF",
        marginTop: 5,
        fontWeight: "600",
    },
    box: {
        width: "85%",
        backgroundColor: "#FFFFFF",
        padding: 25,
        borderRadius: 20,
        elevation: 8,
        borderColor: "#90CAF9",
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
        color: "#1976D2",
    },
    input: {
        width: "100%",
        borderWidth: 1.5,
        borderColor: "#90CAF9",
        backgroundColor: "#F5FAFF",
        color: "#333333",
        padding: 12,
        borderRadius: 12,
        marginBottom: 15,
        fontSize: 15,
    },
    forgotPassword: {
        alignSelf: "flex-end",
        marginBottom: 20,
    },
    forgotText: {
        color: "#1976D2",
        fontSize: 14,
        fontWeight: "600",
    },
    button: {
        backgroundColor: "#42A5F5",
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
        color: "#FFFFFF",
        fontWeight: "bold",
        fontSize: 16,
    },
    link: {
        marginTop: 15,
        color: "#1976D2",
        textAlign: "center",
        fontSize: 15,
    },
});