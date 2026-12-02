import * as LocalAuthentication from "expo-local-authentication";

export type BiometricInfo = {
    available: boolean;
    hasHardware: boolean;
    enrolled: boolean;
    hasFingerprint: boolean;
    hasFaceRecognition: boolean;
};

export async function getBiometricInfo(): Promise<BiometricInfo> {
    const hasHardware =
        await LocalAuthentication.hasHardwareAsync();

    const enrolled =
        await LocalAuthentication.isEnrolledAsync();

    const types =
        await LocalAuthentication.supportedAuthenticationTypesAsync();

    return {
        available: hasHardware && enrolled,
        hasHardware,
        enrolled,
        hasFingerprint: types.includes(
            LocalAuthentication.AuthenticationType.FINGERPRINT
        ),
        hasFaceRecognition: types.includes(
            LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION
        ),
    };
}

export async function authenticateBiometric() {
    const info = await getBiometricInfo();

    if (!info.hasHardware) {
        return {
            success: false,
            error: "NOT_AVAILABLE",
        };
    }

    if (!info.enrolled) {
        return {
            success: false,
            error: "NOT_ENROLLED",
        };
    }

    try {
        const result =
            await LocalAuthentication.authenticateAsync({
                promptMessage: "Unlock PayFlow",
                cancelLabel: "Use password",
                fallbackLabel: "Use device passcode",
                disableDeviceFallback: false,
                biometricsSecurityLevel: "strong",
            });

        return {
            success: result.success,
            error: result.success ? null : result.error,
        };
    } catch {
        return {
            success: false,
            error: "AUTHENTICATION_ERROR",
        };
    }
}
