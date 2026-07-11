import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';


interface DailyChallengeProps {
  title?: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  tag?: string;
  onPress?: () => void;
}

const DailyChallengeCard = ({
  title = "Merge Intervals",
  difficulty = "Medium",
  tag = "Array",
  onPress,
}: DailyChallengeProps) => {
  const getDifficultyColor = () => {
    if (difficulty === 'Easy') return '#00B8A3';
    if (difficulty === 'Hard') return '#FF2D55';
    return '#FFB800'; 
  };

  return (
    <View style={styles.card}>
      <View style={styles.ambientCircle} />

      <View style={styles.headerRow}>
        <Feather name="activity" size={14} color="#00D48A" style={styles.headerIcon} />
        <Text style={styles.headerText}>DAILY CHALLENGE</Text>
      </View>

      <Text style={styles.challengeTitle}>{title}</Text>

      <View style={styles.metaRow}>
        <Text style={[styles.difficultyText, { color: getDifficultyColor() }]}>
          {difficulty}
        </Text>
        <Text style={styles.dotSeparator}>•</Text>
        <Text style={styles.tagText}>{tag}</Text>
      </View>

      <Pressable 
        onPress={onPress}
        style={({ pressed }) => [
          styles.actionButton,
          pressed && styles.buttonPressed
        ]}
      >
        <Text style={styles.actionButtonText}>Solve Now</Text>
        <Feather name="arrow-right" size={16} color="#131316" />
      </Pressable>
    </View>
  );
};

export default DailyChallengeCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#0D1514', 
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#192C28',   
    padding: 24,
    position: 'relative',     
    overflow: 'hidden',        
    marginTop: 20,
  },
  ambientCircle: {
    position: 'absolute',
    top: -40,
    right: -30,
    width: 160,
    height: 160,
    borderRadius: 80,
    opacity: 0.5,
    backgroundColor: '#172B26',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerIcon: {
    marginRight: 6,
  },
  headerText: {
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
    color: '#00D48A',
    fontWeight : "bold",
    letterSpacing: 0.5,
  },
  challengeTitle: {
    fontSize: 18,
    fontWeight : "bold",
    color: '#FFFFFF',
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,         
  },
  difficultyText: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
  },
  dotSeparator: {
    color: '#3A3A44',
    marginHorizontal: 8,
    fontSize: 14,
  },
  tagText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#4E5B63',          // Muted dark gray-blue for tags
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',   // Keeps button sized to content instead of screen width
    backgroundColor: '#00D48A',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 99,          // Perfect capsule pill geometry shape style
  },
  actionButtonText: {
    color: '#131316',
    fontSize: 12,
    fontFamily: 'Inter_700Bold',
    marginRight: 6,            // Gap spacing pushing down the chevron arrow
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
});
