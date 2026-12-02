import { enableBiometric, login } from "@/services/auth.service";
import { authenticateBiometric, getBiometricInfo } from "@/services/biometric.service";
import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function LoginScreen() {
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin() {
        try {
            setLoading(true);

            await login(phone, password);

            const info = await getBiometricInfo();

            if (info.available) {
                const result = await authenticateBiometric();

                if (result.success) {
                    await enableBiometric();
                    router.replace("/?unlocked=1");
                    return;
                }

                Alert.alert(
                    "Enable biometric unlock?",
                    "You can enable it next time from settings."
                );
            }

            router.replace("/?unlocked=1");
        } catch (error) {
            Alert.alert(
                "Login failed",
                error instanceof Error
                    ? error.message
                    : "Something went wrong"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <View className="flex-1 bg-background justify-center px-7">
            <Text className="text-4xl font-extrabold text-primary">
                PayFlow
            </Text>

            <Text className="text-textSecondary mt-2 mb-10">
                Your payments, simplified.
            </Text>

            <Text className="text-lg font-bold mb-2">
                Mobile number
            </Text>

            <TextInput
                className="bg-white border border-gray-200 rounded-xl p-4 mb-5"
                placeholder="Enter mobile number"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
                maxLength={10}
            />

            <Text className="text-lg font-bold mb-2">
                Password
            </Text>

            <TextInput
                className="bg-white border border-gray-200 rounded-xl p-4 mb-7"
                placeholder="Enter password"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            <TouchableOpacity
                className="bg-primary rounded-xl p-4 items-center"
                onPress={handleLogin}
                disabled={loading}
            >
                <Text className="text-white font-bold text-base">
                    {loading ? "Please wait..." : "Login"}
                </Text>
            </TouchableOpacity>

            <Text className="text-center text-textSecondary mt-5">
                Demo only — connect your real authentication API.
            </Text>
        </View>
    );
}
