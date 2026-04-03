import React from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
} from "react-native";

export default function AddPostScreen() {
  return (
    <View style={styles.container}>

      {/* Top Section */}
      <View style={styles.header}>
        <Image
          source={require("../assets/images/v.jpg")}
          style={styles.avatar}
        />
        <TextInput
          placeholder="What's on your mind?"
          style={styles.input}
          multiline
        />
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Action Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionText}>📷 Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionText}>🎥 Video</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionText}>📰 Post</Text>
        </TouchableOpacity>
      </View>

      {/* Post Button */}
      <TouchableOpacity style={styles.postButton}>
        <Text style={styles.postText}>Post</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f2f5",
    padding: 15,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 12,
    elevation: 3,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  input: {
    flex: 1,
    minHeight: 80,
    textAlignVertical: "top",
  },
  divider: {
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 15,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  actionBtn: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    elevation: 2,
  },
  actionText: {
    fontWeight: "500",
  },
  postButton: {
    marginTop: 20,
    backgroundColor: "#1877f2",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  postText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});