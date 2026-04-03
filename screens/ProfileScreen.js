import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function ProfileScreen() {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Profile</Text>
      </View>

      {/* PROFILE CARD */}
      <View style={styles.card}>
        <Image
          source={require("../assets/images/v.jpg")}
          style={styles.avatar}
        />

        <Text style={styles.name}>Young Rider</Text>

        <Text style={styles.bio}>
          🎵 Music • 💻 Developer • 🚀 Creative Mind
        </Text>

        {/* STATS */}
        <View style={styles.stats}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>10</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>2K</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>180</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
        </View>

        {/* BUTTONS */}
        <View style={styles.buttons}>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.btnText}>Edit Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.shareBtn}>
            <Text style={styles.btnText}>Share</Text>
          </TouchableOpacity>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f2f5",
  },

  header: {
    padding: 15,
    backgroundColor: "#fff",
    alignItems: "center",
    elevation: 3,
  },

  headerText: {
    fontSize: 18,
    fontWeight: "bold",
  },

  card: {
    margin: 15,
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
    elevation: 4,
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
    marginBottom: 15,
    textAlign: "center",
  },

  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginVertical: 10,
  },

  statBox: {
    alignItems: "center",
    flex: 1,
  },

  statNumber: {
    fontWeight: "bold",
    fontSize: 16,
  },

  statLabel: {
    color: "gray",
  },

  buttons: {
    flexDirection: "row",
    marginTop: 15,
  },

  editBtn: {
    backgroundColor: "#1877f2",
    padding: 10,
    borderRadius: 8,
    marginRight: 10,
  },

  shareBtn: {
    backgroundColor: "#ccc",
    padding: 10,
    borderRadius: 8,
  },

  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
});