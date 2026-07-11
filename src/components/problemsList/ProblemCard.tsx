import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { colors } from "@/lib/theme";
import { useRouter } from "expo-router";

const ProblemCard = () => {
    const router = useRouter();
  return (
    <View style ={styles.container}>
    <Pressable 
        onPress={() => router.push(`/(tabs)/problems/`)}
        style={styles.questionCard}>
      <View style={styles.cardInner}>
        <View style={styles.numberContainer}>
          <Text style={styles.questionNumber}>3</Text>
        </View>

        <View style={styles.rightContainer}>
          <View style={styles.contentContainer}>
            <Text style={styles.questionTitle}>Question Title</Text>
            <Text style={styles.difficultyText}>Medium</Text>
          </View>
        </View>
      </View>
    </Pressable>
    </View>
  );
};

export default ProblemCard;

const styles = StyleSheet.create({
    container : {
        display : "flex",
        alignItems : "center",
        justifyContent : "center",
       
    },

  questionCard: {
    width: "100%",
    backgroundColor: "#1B1B1F",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2B2B30",
    paddingHorizontal: 18,
    paddingVertical: 18,
    marginBottom: 18,
 
  },

  cardInner: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },

  numberContainer: {
    width: 35,
    height: 35,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2A2416",
    borderWidth: 1.5,
    borderColor: "#7A5A00",
    marginRight: 16,
  },

  questionNumber: {
    fontSize: 18,
    color: "#F4B400",
  },

  rightContainer: {
    flex: 1,
    alignContent : "center",
  },

  contentContainer: {
    flex: 1,
    justifyContent: "space-between",
    flexDirection : "row",
    alignItems : "center"
  },

  questionTitle: {
    fontSize: 16,
    color: "#FFFFFF",
    marginBottom: 4,
    fontWeight : 'bold'
  },

  difficultyText: {
    fontSize: 12,
    color: colors.lime,
  },
});
