import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";

export default function NotificationsScreen() {
  const notifications = [
    { id: 1, text: "John liked your post 👍" },
    { id: 2, text: "Sarah commented on your post 💬" },
    { id: 3, text: "Bob started following you 👤" },
    { id: 4, text: "Mike started following you 👤" },
    { id: 5, text: "John liked your post ❤️" },
  ];

  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>Notifications</Text>

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.notification}>
            <Text>{item.text}</Text>
          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: "#f0f2f5",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  notification: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
});