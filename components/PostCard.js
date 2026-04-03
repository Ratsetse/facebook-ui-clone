import React from "react";
import Avatar from "./Avatar";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from "react-native";

export default function PostCard({ username, content, image, profilePic }) {
  return (
    <View style={styles.card}>

      {/* HEADER */}
      <View style={styles.header}>
        <Avatar image={profilePic} />
        <View>
          <Text style={styles.username}>{username}</Text>
          <Text style={styles.time}>2h ago</Text>
        </View>
      </View>

      {/* CONTENT */}
      <Text style={styles.content}>{content}</Text>

      {image && <Image source={image} style={styles.postImage} />}

      {/* ACTIONS */}
      <View style={styles.actions}>
        <TouchableOpacity onPress={() => Alert.alert("Liked!")}>
          <Text style={styles.actionText}>👍 Like</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => Alert.alert("Comment clicked")}>
          <Text style={styles.actionText}>💬 Comment</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => Alert.alert("Shared!")}>
          <Text style={styles.actionText}>↗️ Share</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 12,
    marginVertical: 8,
    borderRadius: 15,
    elevation: 5,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  username: {
    fontWeight: "bold",
    fontSize: 16,
  },
  time: {
    fontSize: 12,
    color: "gray",
  },
  content: {
    fontSize: 14,
    marginBottom: 10,
  },
  postImage: {
  width: "100%",
  height: "100%",
  aspectRatio: 1,
  borderRadius: 15,
  marginTop: 5,
},
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 12,
    borderTopWidth: 1,
    borderColor: "#eee",
    paddingTop: 10,
  },
  actionText: {
    fontWeight: "500",
  },
});