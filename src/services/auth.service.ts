import * as SecureStore from "expo-secure-store";

const TOKEN_KEY = "payflow_access_token";
const BIOMETRIC_KEY = "payflow_biometric_enabled";

export async function saveSession(token: string) {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
}

export async function getSession() {
    return SecureStore.getItemAsync(TOKEN_KEY);
}

export async function clearSession() {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
    await SecureStore.deleteItemAsync(BIOMETRIC_KEY);
}

export async function enableBiometric() {
    await SecureStore.setItemAsync(BIOMETRIC_KEY, "true");
}

export async function disableBiometric() {
    await SecureStore.deleteItemAsync(BIOMETRIC_KEY);
}

export async function isBiometricEnabled() {
    const value = await SecureStore.getItemAsync(BIOMETRIC_KEY);
    return value === "true";
}

// Demo login. Replace with your backend API.
export async function login(
    phone: string,
    password: string
) {
    if (phone.length < 10 || password.length === 0) {
        throw new Error("Invalid credentials");
    }

    const mockToken = "demo-session-token";

    await saveSession(mockToken);

    return mockToken;
}
