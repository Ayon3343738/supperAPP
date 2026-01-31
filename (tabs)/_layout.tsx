
import { HapticTab } from "@/components/HapticTab";
import TabBarBackground from "@/components/ui/TabBarBackground";
import { Colors } from "@/constants/Colors";
import { useRestoreLastTab } from "@/hooks/useRestoreLastTab";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Platform } from "react-native";

type TabType = {
  name: string;
  options: {
    headerShown: boolean;
    title: string;
    icon: keyof typeof Ionicons.glyphMap;
    iconFocused: keyof typeof Ionicons.glyphMap;
  };
};

const tabs: TabType[] = [
  {
    name: "index",
    options: {
      headerShown: true,
      title: "Feed",
      icon: "layers-outline",
      iconFocused: "layers-sharp",
    },
  },
  {
    name: "library",
    options: {
      headerShown: true,
      title: "Library",
      icon: "book-outline",
      iconFocused: "book",
    },
  },
  {
    name: "apps",
    options: {
      headerShown: false,
      title: "My Apps",
      icon: "apps-outline",
      iconFocused: "apps",
    },
  },
  {
    name: "profile",
    options: {
      headerShown: true,
      title: "Profile",
      icon: "person-circle-outline",
      iconFocused: "person-circle",
    },
  },
];

export default function TabLayout() {
  // Load last active tab and navigate to it
  useRestoreLastTab();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.companyOrange,
        headerShown: true,
        tabBarButton: HapticTab,
        tabBarBackground: TabBarBackground,
        tabBarStyle: Platform.select({
          ios: {
            position: "absolute",
          },
        }),
      }}
    >
      {tabs.map((tab, index) => (
        <Tabs.Screen
          key={`tab-${index}`}
          name={tab.name}
          options={{
            tabBarAccessibilityLabel: `tab_${tab.name}`,
            headerShown: tab.options.headerShown,
            title: tab.options.title,
            headerTitleAllowFontScaling: false,
            tabBarIcon: ({ focused, color }) => (
              <Ionicons
                name={focused ? tab.options.iconFocused : tab.options.icon}
                size={28}
                color={color}
              />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
