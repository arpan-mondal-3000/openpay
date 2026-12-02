
import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "@/components/Header";

import {
  BalanceCard,
  BottomNavigation,
  QuickActions,
  Services,
  TransactionList,
} from "@/components/HomeSections";

import { useAppLock } from "@/hooks/useAppLock";
import { getSession, isBiometricEnabled } from "@/services/auth.service";
import { authenticateBiometric } from "@/services/biometric.service";

export default function HomeScreen() {
  const params = useLocalSearchParams<{ unlocked?: string }>();

  const [locked, setLocked] = useState(true);
  const [ready, setReady] = useState(false);
  const [authenticating, setAuthenticating] = useState(false);

  const lockApp = useCallback(() => {
    setLocked(true);
  }, []);

  useAppLock(!locked, lockApp);

  useEffect(() => {
    async function initialize() {
      const token = await getSession();

      if (!token) {
        router.replace("/login");
        return;
      }

      if (params.unlocked !== "1") {
        const enabled = await isBiometricEnabled();

        if (!enabled) {
          router.replace("/login");
          return;
        }

        router.replace("/unlock");
        return;
      }

      setLocked(false);
      setReady(true);
    }

    initialize();
  }, [params.unlocked]);

  async function unlockAgain() {
    try {
      setAuthenticating(true);

      const result = await authenticateBiometric();

      if (result.success) {
        setLocked(false);
      } else {
        Alert.alert(
          "Unable to unlock",
          "Try biometric authentication again or use your password.",
          [
            { text: "Retry", style: "cancel" },
            {
              text: "Use password",
              onPress: () => router.replace("/login"),
            },
          ]
        );
      }
    } catch {
      Alert.alert("Error", "Authentication could not be completed.");
    } finally {
      setAuthenticating(false);
    }
  }

  if (!ready) {
    return (
      <SafeAreaView
        className="flex-1 bg-background items-center justify-center"
        edges={["top"]}
      >
        <StatusBar style="light" />
        <Text className="text-primary font-bold">PayFlow</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      className="flex-1 bg-primary"
      edges={["top"]}
    >
      <StatusBar style="light" />

      {/* Fixed Header */}
      <View className="bg-primary">
        <Header />
      </View>

      {/* Scrollable Main Content */}
      <ScrollView
        className="flex-1 bg-background"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 15 }}
      >
        <View className="p-4">
          <BalanceCard />
          <QuickActions />
          <Services />
          <TransactionList />
        </View>
      </ScrollView>

      {/* Fixed Bottom Navigation */}
      <BottomNavigation />

      {/* Biometric Lock Overlay */}
      {locked && (
        <View className="absolute inset-0 bg-background items-center justify-center px-8">
          <View className="w-24 h-24 bg-purple-100 rounded-full items-center justify-center mb-6">
            <Ionicons
              name="finger-print"
              size={55}
              color="#5F259F"
            />
          </View>

          <Text className="text-2xl font-extrabold text-textPrimary">
            PayFlow Locked
          </Text>

          <Text className="text-textSecondary text-center mt-3 mb-8">
            Authenticate to access your payments.
          </Text>

          <TouchableOpacity
            className="bg-primary w-full rounded-xl p-4 items-center"
            onPress={unlockAgain}
            disabled={authenticating}
          >
            <Text className="text-white font-bold">
              {authenticating ? "Verifying..." : "Unlock"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.replace("/login")}
            className="mt-6"
          >
            <Text className="text-primary font-bold">
              Use password instead
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}
