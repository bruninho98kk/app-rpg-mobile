import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { TextInput, Button, Surface, IconButton } from 'react-native-paper';

export default function AddCharacterForm({ onAdd }) {
  const [name, setName] = useState('');

  const handleSubmit = () => {
    if (name.trim()) {
      onAdd(name.trim());
      setName('');
    }
  };

  return (
    <Surface style={styles.container} elevation={4}>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          mode="outlined"
          placeholder="🎭 Nome do novo personagem..."
          value={name}
          onChangeText={setName}
          onSubmitEditing={handleSubmit}
        />
        <Button
          mode="contained"
          onPress={handleSubmit}
          style={styles.button}
          icon="sword"
        >
          Adicionar
        </Button>
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    borderRadius: 12,
    elevation: 4,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  form: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  button: {
    paddingHorizontal: 12,
    borderRadius: 8,
  },
});
