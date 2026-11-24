import { Tabs } from "expo-router";

export default function TabsLayout() {
    return (
        <Tabs>
            <Tabs.Screen name="index" options={{ title: "Home" }} />
            <Tabs.Screen name="my-tasks" options={{ title: "My Tasks" }} />
            <Tabs.Screen name="leave" options={{ title: "Leave" }} />
            <Tabs.Screen name="attendance" options={{ title: "Attendance" }} />
            <Tabs.Screen name="settings" options={{ title: "Settings" }} />
        </Tabs>
    );
}