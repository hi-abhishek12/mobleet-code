import { StyleSheet, Text, View } from "react-native";
import React, { useEffect } from "react";
import ProblemCard from "./ProblemCard";

const ProblemList = () => {
  // useEffect(() => {
  //     async function problemList() {
  //         const response = await fetch('/api/submit',{
  //             method : 'POST',

  //         })
  //         const text = await response.text();
  //         console.log("Raw Server Response:", text);

  //     }

  //     problemList()
  // },[])

  return (
    <>
      <View>
        <View>
          <Text style={styles.continueSovlingHeading}>Continue Solving</Text>
        </View>
        <View>
          <ProblemCard />
        </View>
      </View>
    </>
  );
};

export default ProblemList;

const styles = StyleSheet.create({
    continueSovlingHeading : {
        fontWeight : "bold",
        color : "white",
        fontSize : 16,
        marginVertical : 12,

    }
});
