import { StyleSheet, View, Image, Text } from "react-native";
import React from "react";
import { useAuthStore } from "@/state/auth-store";
import { colors } from "@/lib/theme";

function ProfilePicture() {
  const profilePicture = useAuthStore(
    (state) => state.user?.user_metadata?.avatar_url,
  );

  return (
    <View style={styles.container}>
      {profilePicture ? (
        <Image source={{ uri: profilePicture }} style={styles.profileImage} />
      ) : (
        <View style={styles.placeholderCircle}>
          <Text style={styles.placeholderText}>hello</Text>
        </View>
      )}
    </View>
  );
}

export default ProfilePicture;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding : 10
  },
  profileImage: {
    width: 30,
    height: 30,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: colors.lime,
  },
  placeholderCircle: {
    width: 40,
    height: 40,
    borderRadius: 25,
    backgroundColor: "#444",
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderText: {
    color: "white",
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
  },
});
