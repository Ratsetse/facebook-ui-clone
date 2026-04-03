import React from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
} from "react-native";

export default function SearchScreen() {
  const users = [
    { id: 1, name: "Thobo Taba" },
    { id: 2, name: "Sarah Smith" },
    { id: 3, name: "Young Rider" },
    { id: 4, name: "Mike Miller" },
  ];

  return (
    <View style={styles.container}>
      
      <TextInput
        placeholder="Search..."
        style={styles.searchBar}
      />

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.resultItem}>
            <Text>{item.name}</Text>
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
  searchBar: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  resultItem: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
});