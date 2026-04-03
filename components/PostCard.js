import React from "react";
import Avatar from "./Avatar";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function PostCard({ username, content, image }) {

return (
  <View style={styles.card}>
    
    {/* Header */}
    <View style={styles.header}>
      <Avatar image="https://via.placeholder.com/100" />
      <Text style={styles.username}>{username}</Text>
    </View>

    {/* Content */}
    <Text style={styles.content}>{content}</Text>

    {image && (
      <Image source={{ uri: image }} style={styles.postImage} />
    )}

    {/* Actions */}
    <View style={styles.actions}>
      <Text>👍 Like</Text>
      <Text>💬 Comment</Text>
      <Text>↗️ Share</Text>
    </View>
  </View>
);
}

const styles = StyleSheet.create({
    header: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 8,
},
  card: {
    backgroundColor: "#fff",
    padding: 12,
    marginVertical: 8,
    borderRadius: 15,
    elevation: 5,
  },
  username: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 5,
  },
  content: {
    fontSize: 14,
    marginBottom: 10,
  },
  postImage: {
    width: "100%",
    height: 220,
    borderRadius: 15,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 12,
  },
});