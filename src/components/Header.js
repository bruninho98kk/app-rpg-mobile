import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Title, Text } from 'react-native-paper';

export default function Header() {
  return (
    <View style={styles.container}>
      <Title style={styles.title}>🏰 RPG Party Manager</Title>
      <Text style={styles.subtitle}>Gerencie sua party de heróis</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#7C4DFF',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    elevation: 4,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    marginBottom: 4,
  },
  subtitle: {
    color: '#FFD700',
    fontSize: 16,
    opacity: 0.95,
    fontWeight: '500',
  },
});
