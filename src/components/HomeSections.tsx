
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import {
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PURPLE = "#5F259F";

function SectionTitle({ title, action }: {
    title: string;
    action?: string;
}) {
    return (
        <View className="flex-row justify-between items-center mb-4">
            <Text className="text-base font-extrabold text-textPrimary">
                {title}
            </Text>
            {action && (
                <Text className="text-primary text-xs font-bold">
                    {action}
                </Text>
            )}
        </View>
    );
}

function ActionItem({ icon, title, onPress }: {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    onPress?: () => void;
}) {
    return (
        <TouchableOpacity
            onPress={onPress}
            className="items-center flex-1"
        >
            <View className="w-12 h-12 rounded-full bg-purple-100 items-center justify-center mb-2">
                <Ionicons name={icon} size={23} color={PURPLE} />
            </View>
            <Text className="text-textPrimary text-xs text-center">
                {title}
            </Text>
        </TouchableOpacity>
    );
}

export function BalanceCard() {
    return (
        <View className="bg-white rounded-2xl p-4 mb-4">
            <View className="flex-row justify-between items-center mb-4">
                <Text className="font-bold text-textPrimary">
                    Payment accounts
                </Text>
                <View className="bg-green-100 px-3 py-1 rounded-full">
                    <Text className="text-success text-xs font-bold">
                        UPI Active
                    </Text>
                </View>
            </View>

            <View className="flex-row justify-between items-center">
                <View>
                    <Text className="text-textSecondary text-xs mb-1">
                        Available bank balance
                    </Text>
                    <Text className="text-2xl font-extrabold text-textPrimary">
                        ₹24,580.00
                    </Text>
                </View>

                <View className="w-12 h-12 bg-purple-100 rounded-full items-center justify-center">
                    <Ionicons name="wallet-outline" size={24} color={PURPLE} />
                </View>
            </View>

            <View className="border-t border-gray-100 mt-4 pt-3 flex-row justify-between">
                <Text className="text-textSecondary text-xs">
                    HDFC Bank •••• 4582
                </Text>
                <Text className="text-primary font-bold text-xs">
                    Check balance →
                </Text>
            </View>
        </View>
    );
}

export function QuickActions() {
    const actions = [
        { icon: "scan-outline", title: "Scan & Pay" },
        { icon: "phone-portrait-outline", title: "To Mobile" },
        { icon: "business-outline", title: "To Bank" },
        { icon: "people-outline", title: "To Contact" },
    ] as const;

    return (
        <View className="bg-white rounded-2xl p-4 mb-4">
            <SectionTitle title="Money transfers" />

            <View className="flex-row">
                {actions.map((item) => (
                    <ActionItem
                        key={item.title}
                        icon={item.icon}
                        title={item.title}
                    />
                ))}
            </View>
        </View>
    );
}

export function Services() {
    const services = [
        { icon: "phone-portrait-outline", title: "Mobile" },
        { icon: "bulb-outline", title: "Electricity" },
        { icon: "tv-outline", title: "DTH" },
        { icon: "wifi-outline", title: "Broadband" },
        { icon: "car-outline", title: "FASTag" },
        { icon: "water-outline", title: "Water" },
        { icon: "shield-checkmark-outline", title: "Insurance" },
        { icon: "grid-outline", title: "More" },
    ] as const;

    return (
        <View className="bg-white rounded-2xl p-4 mb-4">
            <SectionTitle title="Recharge & bills" />

            <View className="flex-row flex-wrap">
                {services.map((item) => (
                    <View key={item.title} className="w-1/4 mb-5">
                        <ActionItem
                            icon={item.icon}
                            title={item.title}
                        />
                    </View>
                ))}
            </View>
        </View>
    );
}

const transactions = [
    {
        name: "Rahul Sharma",
        date: "Today, 4:30 PM",
        amount: "- ₹500",
        icon: "account-outline",
        received: false,
    },
    {
        name: "Electricity Bill",
        date: "Today, 10:15 AM",
        amount: "- ₹1,250",
        icon: "lightning-bolt-outline",
        received: false,
    },
    {
        name: "Priya Das",
        date: "Yesterday",
        amount: "+ ₹2,000",
        icon: "account-outline",
        received: true,
    },
];

export function TransactionList() {
    return (
        <View className="bg-white rounded-2xl p-4 mb-4">
            <SectionTitle
                title="Recent transactions"
                action="See all"
            />
            <View className="gap-3">
                {transactions.map((item) => (
                    <View
                        key={item.name}
                        className="flex-row items-center"
                    >
                        <View className="w-11 h-11 rounded-full bg-purple-100 items-center justify-center">
                            <MaterialCommunityIcons
                                name={item.icon as any}
                                size={23}
                                color={PURPLE}
                            />
                        </View>

                        <View className="flex-1 ml-3">
                            <Text className="font-bold text-textPrimary">
                                {item.name}
                            </Text>
                            <Text className="text-textSecondary text-xs mt-1">
                                {item.date}
                            </Text>
                        </View>

                        <Text
                            className={`font-bold ${item.received ? "text-success" : "text-textPrimary"
                                }`}
                        >
                            {item.amount}
                        </Text>
                    </View>
                ))}
            </View>
        </View>
    );
}

export function BottomNavigation() {
    const insets = useSafeAreaInsets();
    const items = [
        { icon: "home-outline", label: "Home", active: true },
        { icon: "time-outline", label: "History", active: false },
        { icon: "gift-outline", label: "Rewards", active: false },
        { icon: "person-outline", label: "Profile", active: false },
    ] as const;

    return (
        <View className="flex-row bg-white py-3 border-t border-gray-100"
            style={{ paddingBottom: insets.bottom + 12 }}
        >
            {items.map((item) => (
                <TouchableOpacity
                    key={item.label}
                    className="flex-1 items-center"
                >
                    <Ionicons
                        name={item.icon}
                        size={23}
                        color={item.active ? PURPLE : "#77727F"}
                    />
                    <Text
                        className={`text-xs mt-1 ${item.active
                            ? "text-primary font-bold"
                            : "text-textSecondary"
                            }`}
                    >
                        {item.label}
                    </Text>
                </TouchableOpacity>
            ))}
        </View>
    );
}
