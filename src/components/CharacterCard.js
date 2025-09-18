import React from 'react';
import { View } from 'react-native';
import { Card, IconButton, Colors, Text, Surface } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const CharacterCard = ({ character, onToggleRecruit, onRemove }) => {
  return (
    <Card
      style={{
        marginVertical: 4,
        backgroundColor: character.recruited ? '#2C3E50' : '#34495E',
      }}
      onPress={() => onToggleRecruit(character)}
      onLongPress={() => onRemove(character)}
    >
      <Card.Content style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View>
          <Text style={{ color: character.recruited ? '#E69A28' : '#ECF0F1', fontSize: 16 }}>
            {character.name}
          </Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {character.recruited ? (
            <MaterialCommunityIcons name="star" size={24} color="#E69A28" />
          ) : (
            <MaterialCommunityIcons name="sleep" size={24} color="#ECF0F1" />
          )}
          <IconButton
            icon="delete"
            size={20}
            iconColor={Colors.red500}
            onPress={() => onRemove(character)}
          />
        </View>
      </Card.Content>
    </Card>
  );
};

export default CharacterCard;
