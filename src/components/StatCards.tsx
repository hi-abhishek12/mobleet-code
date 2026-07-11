import { Pressable, StyleSheet, Text, View } from "react-native";

interface StatCardProps {
  icon: React.ReactNode;           
  label: string;                  
  value: string | number;         
  iconBackgroundColor: string;    
  valueColor?: string;             
}

const StatCard = ({
  icon,
  label,
  value,
  iconBackgroundColor ,
  valueColor ,
} : StatCardProps) => {
  return (
    <View style={styles.card}>
          <Pressable>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: iconBackgroundColor },
        ]}
      >
        {icon}
      </View>

      <Text style={styles.label}>{label}</Text>

      <Text style={[styles.value, { color: valueColor }]}>
        {value}
      </Text>
    </Pressable>
    </View>

  );
};

export default StatCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1B1B1F",
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#2A2A2E",
    width : "35%",
    marginTop : 30,
  },

  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },

  label: {
    fontSize: 12,
    color: "#8A8A94",
    marginBottom: 6,
  },

  value: {
    fontSize: 16,
  },
});