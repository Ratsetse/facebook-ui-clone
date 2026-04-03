import React from "react";
import { View, FlatList, ScrollView, StyleSheet } from "react-native";
import StoryItem from "../components/StoryItem";
import PostCard from "../components/PostCard";

export default function HomeScreen() {
  // Stories data
  const stories = [
    { id: 1, name: "Rider", image: require("../assets/images/v.jpg"), isAdd: true },
    { id: 2, name: "Thabo", image: require("../assets/images/a.jpg") },
    { id: 3, name: "Sarah", image: require("../assets/images/e.png"), isAdd: true },
    { id: 4, name: "Neo", image: require("../assets/images/w.jpg"), isAdd: true },
  ];

  // Posts data
  const posts = [
    {
      id: 1,
      username: "Young Rider",
      content: "Ke hopotse hae 🔥",
      image: require("../assets/images/b.jpg"),
    },
    {
      id: 2,
      username: "Neo",
      content: "Beautiful day ☀️, with some one..",
      image: require("../assets/images/g.png"),
    },
  ];

  return (
    <View style={styles.container}>
      
      {/* STORIES SECTION */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.storiesContainer}
      >
        {stories.map((story) => (
          <StoryItem
            key={story.id}
            name={story.name}
            image={story.image}
            isAdd={story.isAdd}  
          />
        ))}
      </ScrollView>

      {/* POSTS SECTION */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <PostCard
            username={item.username}
            content={item.content}
            image={item.image}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  storiesContainer: {
    marginBottom: 10,
  },
});