import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { router, Stack } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

export default function ForgotPasswordScreen() {
    const [email, setEmail] = useState("");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleResetPassword = () => {
        if (!email) {
            Alert.alert("Lỗi", "Vui lòng nhập email!");
            return;
        }

        // Kiểm tra email hợp lệ
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            Alert.alert("Lỗi", "Email không hợp lệ!");
            return;
        }

        // Giả lập gửi email
        setIsSubmitted(true);
        Alert.alert(
            "Thành công",
            "Link đặt lại mật khẩu đã được gửi đến email của bạn!",
            [
                {
                    text: "OK",
                    onPress: () => router.push("/(auth)/login")
                }
            ]
        );
    };

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <View style={styles.container}>
                {/* Decorative Icon */}
                <View style={styles.iconContainer}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="lock-closed" size={50} color="#D4A017" />
                    </View>
                </View>

                <View style={styles.box}>
                    {!isSubmitted ? (
                        <>
                            <Text style={styles.title}>Quên Mật Khẩu?</Text>
                            <Text style={styles.subtitle}>
                                Đừng lo lắng! Nhập email của bạn và chúng tôi sẽ gửi link đặt lại mật khẩu.
                            </Text>

                            {/* Email Input */}
                            <View style={styles.inputContainer}>
                                <Ionicons name="mail-outline" size={20} color="#D4A017" style={styles.icon} />
                                <TextInput
                                    placeholder="Nhập email của bạn"
                                    value={email}
                                    onChangeText={setEmail}
                                    style={styles.input}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    autoFocus
                                />
                            </View>

                            {/* Submit Button */}
                            <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
                                <Ionicons name="paper-plane" size={18} color="white" />
                                <Text style={styles.buttonText}>Gửi Link Đặt Lại</Text>
                            </TouchableOpacity>

                            {/* Info Box */}
                            <View style={styles.infoBox}>
                                <Ionicons name="information-circle" size={20} color="#D4A017" />
                                <Text style={styles.infoText}>
                                    Link sẽ hết hạn sau 24 giờ. Kiểm tra cả hộp thư spam nếu không thấy email.
                                </Text>
                            </View>
                        </>
                    ) : (
                        <>
                            <View style={styles.successIcon}>
                                <Ionicons name="checkmark-circle" size={80} color="#4CAF50" />
                            </View>
                            <Text style={styles.successTitle}>Email Đã Gửi!</Text>
                            <Text style={styles.successText}>
                                Chúng tôi đã gửi link đặt lại mật khẩu đến email: {"\n"}
                                <Text style={styles.emailText}>{email}</Text>
                            </Text>
                            <Text style={styles.successSubtext}>
                                Vui lòng kiểm tra email và làm theo hướng dẫn.
                            </Text>
                        </>
                    )}

                    {/* Back to Login */}
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => router.push("/(auth)/login")}
                    >
                        <Ionicons name="arrow-back" size={18} color="#D4A017" />
                        <Text style={styles.backText}>Quay lại đăng nhập</Text>
                    </TouchableOpacity>
                </View>

                {/* Support Text */}
                <Text style={styles.supportText}>
                    Cần hỗ trợ? Liên hệ: <Text style={styles.supportEmail}>support@trangsuc.com</Text>
                </Text>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#FFF8E7",
        padding: 20,
    },
    iconContainer: {
        marginBottom: 20,
    },
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#D4A017",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
        borderWidth: 3,
        borderColor: "#F5C542",
    },
    box: {
        width: "100%",
        maxWidth: 400,
        backgroundColor: "white",
        padding: 30,
        borderRadius: 25,
        shadowColor: "#D4A017",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
        elevation: 10,
        borderColor: "#F5C542",
        borderWidth: 2,
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 10,
        color: "#D4A017",
    },
    subtitle: {
        fontSize: 14,
        textAlign: "center",
        marginBottom: 30,
        color: "#666",
        lineHeight: 20,
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 2,
        borderColor: "#E6C35A",
        borderRadius: 15,
        paddingHorizontal: 15,
        marginBottom: 20,
        backgroundColor: "#FFFEF7",
    },
    icon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        paddingVertical: 15,
        fontSize: 15,
    },
    button: {
        backgroundColor: "#D4A017",
        padding: 16,
        borderRadius: 15,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
        shadowColor: "#D4A017",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
        marginBottom: 20,
    },
    buttonText: {
        textAlign: "center",
        color: "white",
        fontWeight: "bold",
        fontSize: 16,
    },
    infoBox: {
        flexDirection: "row",
        backgroundColor: "#FFF4D6",
        padding: 15,
        borderRadius: 12,
        marginBottom: 20,
        alignItems: "flex-start",
        borderWidth: 1,
        borderColor: "#F5C542",
    },
    infoText: {
        flex: 1,
        fontSize: 12,
        color: "#666",
        marginLeft: 10,
        lineHeight: 18,
    },
    successIcon: {
        alignItems: "center",
        marginBottom: 20,
    },
    successTitle: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 15,
        color: "#4CAF50",
    },
    successText: {
        fontSize: 14,
        textAlign: "center",
        marginBottom: 10,
        color: "#666",
        lineHeight: 22,
    },
    emailText: {
        fontWeight: "bold",
        color: "#D4A017",
    },
    successSubtext: {
        fontSize: 13,
        textAlign: "center",
        marginBottom: 20,
        color: "#999",
    },
    backButton: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 8,
        paddingVertical: 12,
    },
    backText: {
        color: "#D4A017",
        fontSize: 15,
        fontWeight: "600",
    },
    supportText: {
        marginTop: 20,
        fontSize: 13,
        color: "#999",
        textAlign: "center",
    },
    supportEmail: {
        color: "#D4A017",
        fontWeight: "bold",
    },
});