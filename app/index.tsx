import { Redirect } from "expo-router";
import { useSelector } from "react-redux";

export default function Index() {
  // If user is logged in, go to tabs
  // If not logged in, go to login
  //@ts-ignore
  const user = useSelector((state) => state?.auth?.user)
  console.log(user)

  if (user) {

    return <Redirect href="/(tabs)" />;
  } else {
    console.log("Hi")
    return <Redirect href="/(auth)/login" />;
  }
}
