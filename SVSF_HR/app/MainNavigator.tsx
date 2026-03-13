import ApiLogsScreen from "@/pages/ApiLogsScreen";
import CameraScreen from "@/pages/CameraScreen";
import Network from "@/pages/NetworkScreen";
import OpenLink from "@/pages/OpenLinkScreen";
import PDF from "@/pages/PDF";
import PendingScreen from "@/pages/PendingScreen";
import PermissionScreen from "@/pages/PermissionScreen";
import Pin from "@/pages/PinScreen";
import Print from "@/pages/Print";
import Record from "@/pages/RecordScreen";
import SelectCompany from "@/pages/selectCompany";
import Sharedfile from "@/pages/SharedFileScreen";
import VerificationScreen from "@/pages/VerificationScreen";
import Webview from "@/pages/Webview";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";


const MainStack = createNativeStackNavigator();
export default function MainNavigator() {
  const [initialRoute, setInitialRoute] = useState<string | null>(null);

  useEffect(() => {
    const checkUserDetails = async () => {
      try {
        const savedCompany = await AsyncStorage.getItem('company');
        if (savedCompany) {
          setInitialRoute("Webview");
        } else {
          setInitialRoute("SelectCompany");
        }
      } catch (error) {
        console.error('Error checking user details:', error);
        setInitialRoute("SelectCompany");
      }
    };

    checkUserDetails();
  }, []);

  if (initialRoute === null) {
    return null; // Or a loading spinner
  }

  return (
    <MainStack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRoute}>
      <MainStack.Screen name="SelectCompany" component={SelectCompany} />
      <MainStack.Screen name="PermissionScreen" component={PermissionScreen} />
      <MainStack.Screen name="VerificationScreen" component={VerificationScreen} />
      <MainStack.Screen name="OpenLink" component={OpenLink} />
      <MainStack.Screen name="Webview" component={Webview} />
      <MainStack.Screen name="PDF" component={PDF} />
      <MainStack.Screen name="Print" component={Print} />
      <MainStack.Screen name="Pin" component={Pin} />
      <MainStack.Screen name="Record" component={Record} />
      <MainStack.Screen name="Camera" component={CameraScreen} />
      <MainStack.Screen name="Sharedfile" component={Sharedfile} />
      <MainStack.Screen name="ApiLogsScreen" component={ApiLogsScreen} />
      <MainStack.Screen name="Network" component={Network} />
    </MainStack.Navigator>
  )
}


