import { Ionicons } from "@expo/vector-icons";
import { Text, TouchableOpacity, View } from "react-native";

export default function Header() {
    return (
        <View className="bg-primary px-5 pt-3 pb-5">
            <View className="flex-row items-center justify-between mb-5">
                <View className="flex-row items-center">
                    <View className="w-11 h-11 bg-white rounded-full items-center justify-center">
                        <Ionicons name="person" size={22} color="#5F259F" />
                    </View>

                    <Text className="text-white text-lg font-bold ml-3">
                        Hello, Arpan
                    </Text>
                </View>

                <View className="flex-row items-center gap-5">
                    <TouchableOpacity>
                        <Ionicons name="notifications-outline" size={24} color="white" />
                    </TouchableOpacity>

                    <TouchableOpacity>
                        <Ionicons name="help-circle-outline" size={24} color="white" />
                    </TouchableOpacity>
                </View>
            </View>

            <View className="bg-white rounded-xl flex-row items-center px-4 py-3">
                <Ionicons name="search-outline" size={20} color="#77727F" />
                <Text className="text-textSecondary ml-3">
                    Search people, payments and services
                </Text>
            </View>
        </View>
    );
}