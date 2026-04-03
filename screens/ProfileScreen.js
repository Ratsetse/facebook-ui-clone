import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      
      <Image
        source={{ uri: "https://via.placeholder.com/150" }}
        style={styles.avatar}
      />

      <Text style={styles.name}>Young Rider</Text>

      <Text style={styles.bio}>
        Music • Lifestyle • Developer 🚀
      </Text>

      <View style={styles.stats}>
        <Text>Posts: 10</Text>
        <Text>Followers: 2K</Text>
        <Text>Following: 180</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f0f2f5",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
  },
  bio: {
    color: "gray",
    marginBottom: 10,
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    marginTop: 10,
  },
});