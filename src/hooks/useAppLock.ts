import { useEffect, useRef } from "react";
import { AppState, AppStateStatus } from "react-native";

export function useAppLock(
    isAuthenticated: boolean,
    lockApp: () => void
) {
    const backgrounded = useRef(false);

    useEffect(() => {
        const subscription = AppState.addEventListener(
            "change",
            (nextState: AppStateStatus) => {
                if (
                    nextState === "background" ||
                    nextState === "inactive"
                ) {
                    if (isAuthenticated) {
                        backgrounded.current = true;
                    }
                }

                if (
                    nextState === "active" &&
                    backgrounded.current
                ) {
                    backgrounded.current = false;
                    lockApp();
                }
            }
        );

        return () => subscription.remove();
    }, [isAuthenticated, lockApp]);
}
