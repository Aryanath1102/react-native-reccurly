import {View, Text} from 'react-native'
import {Link} from "expo-router";
import "@/global.css";

const SignIn = () => {
    return (
      <View>
        <Text>SignUp</Text>
        <Link href="/(auth)/sign-in"> Sign In </Link>
        <Link href="/">Go back</Link>
      </View>
    );
}
export default SignIn
