import React from "react";
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from "react-native";

export default function AddPostScreen() {
  return (
    <View style={styles.container}>
      
      <TextInput
        placeholder="What's on your mind?"
        style={styles.input}
        multiline
      />

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.button}>
          <Text>Photo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text>Video</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text>Post</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  input: {
    height: 120,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    textAlignVertical: "top",
    marginBottom: 15,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  button: {
    backgroundColor: "#1877f2",
    padding: 10,
    borderRadius: 8,
  },
});