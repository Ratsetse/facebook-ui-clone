import React from "react";
import { View, FlatList, ScrollView, StyleSheet, Text } from "react-native";
import StoryItem from "../components/StoryItem";
import PostCard from "../components/PostCard";

export default function HomeScreen() {

  const stories = [
    { id: 1, name: "You", image: require("../assets/images/v.jpg"), isAdd: true },
    { id: 2, name: "Thabo", image: require("../assets/images/a.jpg") },
    { id: 3, name: "Sarah", image: require("../assets/images/e.png") },
    { id: 4, name: "Neo", image: require("../assets/images/w.jpg") },
  ];

  // Posts data
  const posts = [
    {
      id: 1,
      username: "Young Rider",
      content: "Ke hopotse hae 🔥",
      image: require("../assets/images/b.jpg"),
      profilePic: require("../assets/images/v.jpg"),
    },
    {
      id: 2,
      username: "Neo",
      content: "Beautiful day ☀️",
      image: require("../assets/images/g.png"),
      profilePic: require("../assets/images/a.jpg"),
    },
  ];

  return (
    <View style={styles.container}>

    <FlatList
  data={posts}
  keyExtractor={(item) => item.id.toString()}
  showsVerticalScrollIndicator={false}
  ListHeaderComponent={
    <>
      <View style={styles.header}>
        <Text style={styles.logo}>facebook</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesContainer}>
        {stories.map((story) => (
          <StoryItem
            key={story.id}
            name={story.name}
            image={story.image}
            isAdd={story.isAdd}
          />
        ))}
      </ScrollView>
    </>
  }
  renderItem={({ item }) => (
    <PostCard
      username={item.username}
      content={item.content}
      image={item.image}
      profilePic={item.profilePic}
    />
  )}
/>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f2f5",
  },

  header: {
    padding: 12,
    backgroundColor: "#fff",
    marginHorizontal: 10,
    marginTop: 10,
    borderRadius: 10,
    elevation: 3,
  },

  logo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1877f2",
  },

  storiesContainer: {
    paddingHorizontal: 10,
    marginVertical: 10,
  },
});