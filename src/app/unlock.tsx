import { getSession, isBiometricEnabled } from "@/services/auth.service";
import { authenticateBiometric } from "@/services/biometric.service";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
    Alert,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function UnlockScreen() {
    const [loading, setLoading] = useState(false);
    const [available, setAvailable] = useState(false);

    useEffect(() => {
        checkStatus();
    }, []);

    async function checkStatus() {
        const token = await getSession();
        const enabled = await isBiometricEnabled();

        if (!token || !enabled) {
            router.replace("/login");
            return;
        }

        setAvailable(true);
    }

    async function unlock() {
        try {
            setLoading(true);

            const result = await authenticateBiometric();

            if (result.success) {
                router.replace("/?unlocked=1");
            } else {
                Alert.alert(
                    "Authentication failed",
                    "Use your password to continue."
                );
            }
        } finally {
            setLoading(false);
        }
    }

    if (!available) {
        return (
            <View className="flex-1 bg-background items-center justify-center">
                <Text>Checking authentication...</Text>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-background items-center justify-center px-8">
            <View className="w-24 h-24 rounded-full bg-purple-100 items-center justify-center mb-7">
                <Text className="text-5xl">👆</Text>
            </View>

            <Text className="text-3xl font-extrabold text-textPrimary">
                Welcome back!
            </Text>

            <Text className="text-textSecondary text-center mt-3 mb-10">
                Authenticate to securely access your PayFlow account.
            </Text>

            <TouchableOpacity
                className="bg-primary rounded-xl p-4 w-full items-center"
                onPress={unlock}
                disabled={loading}
            >
                <Text className="text-white font-bold">
                    {loading ? "Authenticating..." : "Unlock with Biometrics"}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity
                className="mt-6"
                onPress={() => router.replace("/login")}
            >
                <Text className="text-primary font-semibold">
                    Use password instead
                </Text>
            </TouchableOpacity>
        </View>
    );
}
