import { StyleSheet, Text, View } from "react-native";
import React, { use } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import ProfilePicture from "@/components/ProfilePicture";
import { useAuthStore } from "@/state/auth-store";
import { capitalize } from "@/utils/captializeFirstLetter";
import ProblemList from "@/components/problemsList/ProblemList";
import StatCard from "@/components/StatCards";
import { Ionicons } from "@expo/vector-icons";
// import { MaterialCommunityIcons } from "@expo/vector-icons";
import FontAwesome from '@expo/vector-icons/FontAwesome';
import DailyChallengeCard from "@/components/DailyChallengeCard";



const index = () => {
  const user = useAuthStore((state) => state.user);
  const username = capitalize(user?.user_metadata.full_name);

  return (
    <SafeAreaView style={{ flex: 1, paddingHorizontal: 20 }}>
      <View style={styles.container}>
        <View>
          <Text style={styles.nameText}>Hi, {username} </Text>
        </View>


        <View>
          <ProfilePicture />
        </View>
      </View>


      <View style={styles.statCardContainer}>
        <StatCard
            icon={<Ionicons name="flame" size={20} color="#FF8A00"/>}
            label="streak"
            value="9 days"
            iconBackgroundColor="#16372B"
            valueColor="#00D68F"
          />

      <StatCard
            icon={<FontAwesome name="flag-checkered" size={24} color="black" />}
            label="Solved"
            value="4/10"
            iconBackgroundColor="#F28C28"
            valueColor="#00D68F"
          />
      </View>


      <View>
        <DailyChallengeCard/>
      </View>

      <View>
        <ProblemList />
      </View>



    </SafeAreaView>
  );
};

export default index;


const styles = StyleSheet.create({

  statCardContainer : {
    flexDirection: "row",
    gap: 12,
  },


  container: {
    justifyContent: "space-between",
    flexDirection: "row",
  },


  nameText: {
    fontSize: 24,
    fontWeight: "700",
    color: "#FFFFFF",
    marginTop: 4,
  },
});
