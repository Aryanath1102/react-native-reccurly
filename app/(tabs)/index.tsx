import "@/global.css";
import { Text, View } from "react-native";
import { Link } from "expo-router";

export default function App() {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <Text className="text-xl font-bold text-success">
          Welcome to Nativewind!
        </Text>
        <Link
          href="/onboarding"
          className="mt-4 rounded bg-primary p-4 text-white"
        >
          Go to Onboarding
        </Link>
        <Link
          href="/(auth)/sign-in"
          className="mt-4 rounded bg-primary p-4 text-white"
        >
          Go to Sign in
        </Link>
        <Link
          href="/(auth)/sign-up"
          className="mt-4 rounded bg-primary p-4 text-white"
        >
          Go to Sign up
        </Link>
        <Link href="/subscription/spotify">Spotify Subscription</Link>
        <Link href={{
          pathname: "/subscription",
          params: {id : "claude"},
        }}>Claude Max Subscription</Link>
      </View>
    );
}
