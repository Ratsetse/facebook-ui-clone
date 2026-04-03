import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function StoryItem({ name, image, isAdd }) {
  return (
    <View style={styles.container}>
      
      <View>
        <Image source={{ uri: image }} style={styles.image} />
        
        {isAdd && (
          <View style={styles.addButton}>
            <Text style={styles.plus}>+</Text>
          </View>
        )}
      </View>

      <Text style={styles.text}>{name}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginRight: 10,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#1877f2",
  },
  addButton: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#1877f2",
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  plus: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "bold",
  },
  text: {
    fontSize: 12,
    marginTop: 5,
  },
});