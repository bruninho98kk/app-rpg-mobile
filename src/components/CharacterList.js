import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { ActivityIndicator, List, IconButton } from 'react-native-paper';

export default function CharacterList({ characters, onToggleRecruit, onRemove, loading }) {
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {characters.map((character) => (
        <List.Item
          key={character.id}
          title={character.name}
          description={character.recruited ? 'Recrutado' : 'Disponível'}
          left={(props) => (
            <List.Icon
              {...props}
              icon={character.recruited ? 'account-check' : 'account'}
            />
          )}
          right={(props) => (
            <View style={styles.actions}>
              <IconButton
                {...props}
                icon={character.recruited ? 'account-remove' : 'account-plus'}
                onPress={() => onToggleRecruit(character)}
              />
              <IconButton
                {...props}
                icon="delete"
                onPress={() => onRemove(character)}
              />
            </View>
          )}
          style={[
            styles.item,
            { backgroundColor: character.recruited ? '#E8F5E9' : '#FFFFFF' }
          ]}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  item: {
    marginVertical: 6,
    borderRadius: 12,
    elevation: 3,
    backgroundColor: '#FFFFFF',
    borderLeftWidth: 4,
    borderLeftColor: '#7C4DFF',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
