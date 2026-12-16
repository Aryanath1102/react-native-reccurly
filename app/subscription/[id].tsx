import { View, Text } from "react-native";
import { Link, useLocalSearchParams } from "expo-router";

const SubcriptionDetails = () => {

  const {id} = useLocalSearchParams<{id : String}>();

  return (
    <View>
      <Text>Subcription Details: {id}</Text>
      <Link href = "/">Go back</Link>
    </View>
  );
}
  export default SubcriptionDetails
