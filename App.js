import React, { useState, useEffect } from 'react';
import { SafeAreaView, View, StyleSheet } from 'react-native';
import { Provider as PaperProvider, DefaultTheme, Portal, Modal, Button, Text, Snackbar, SegmentedButtons } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { storageService } from './src/services/storage';

// Componentes
import Header from './src/components/Header';
import CharacterList from './src/components/CharacterList';
import AddCharacterForm from './src/components/AddCharacterForm';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#7C4DFF',
    accent: '#FFD700',
    background: '#F5F5F5',
    surface: '#FFFFFF',
    text: '#1A237E',
    error: '#D32F2F',
    success: '#388E3C',
  },
  roundness: 12,
};

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ visible: false, message: '' });
  const [confirmModal, setConfirmModal] = useState({ visible: false, character: null, action: null });
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadCharacters();
  }, []);

  const loadCharacters = async () => {
    try {
      await storageService.initialize();
      const data = await storageService.getCharacters();
      setCharacters(data);
    } catch (error) {
      console.error('Erro ao carregar personagens:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddCharacter = async (name) => {
    if (!name) return;
    
    try {
      await storageService.addCharacter(name);
      loadCharacters();
    } catch (error) {
      console.error('Erro ao adicionar personagem:', error);
    }
  };

  const handleRemoveCharacter = async (character) => {
    try {
      await storageService.removeCharacter(character);
      loadCharacters();
    } catch (error) {
      console.error('Erro ao remover personagem:', error);
    }
  };

  const handleToggleRecruit = async (character) => {
    try {
      await storageService.toggleRecruit(character);
      loadCharacters();
    } catch (error) {
      console.error('Erro ao atualizar status:', error);
    }
  };

  const showSnackbar = (message) => {
    setSnackbar({ visible: true, message });
  };

  const filteredCharacters = characters.filter(char => {
    if (filter === 'recruited') return char.recruited;
    if (filter === 'available') return !char.recruited;
    return true;
  });

  return (
    <PaperProvider theme={theme}>
      <SafeAreaView style={styles.container}>
        <StatusBar style="light" />
        <Header />
        <View style={styles.content}>
          <AddCharacterForm onAdd={handleAddCharacter} />
          
          <SegmentedButtons
            value={filter}
            onValueChange={setFilter}
            buttons={[
              { value: 'all', label: 'Todos' },
              { value: 'recruited', label: 'Recrutados' },
              { value: 'available', label: 'Disponíveis' }
            ]}
            style={styles.filter}
          />

          <CharacterList
            characters={filteredCharacters}
            onToggleRecruit={(character) => setConfirmModal({ 
              visible: true, 
              character, 
              action: 'recruit'
            })}
            onRemove={(character) => setConfirmModal({ 
              visible: true, 
              character, 
              action: 'remove'
            })}
            loading={loading}
          />
        </View>

        <Portal>
          <Modal
            visible={confirmModal.visible}
            onDismiss={() => setConfirmModal({ visible: false, character: null, action: null })}
            contentContainerStyle={styles.modal}
          >
            <Text variant="titleLarge" style={styles.modalTitle}>
              {confirmModal.action === 'recruit' 
                ? (confirmModal.character?.recruited ? 'Dispensar Personagem' : 'Recrutar Personagem')
                : 'Remover Personagem'
              }
            </Text>
            <Text variant="bodyMedium" style={styles.modalText}>
              {confirmModal.action === 'recruit'
                ? (confirmModal.character?.recruited
                  ? `Deseja dispensar "${confirmModal.character.name}" da party?`
                  : `Deseja recrutar "${confirmModal.character.name}" para a party?`)
                : `Tem certeza que deseja remover "${confirmModal.character?.name}"?`
              }
            </Text>
            <View style={styles.modalButtons}>
              <Button onPress={() => setConfirmModal({ visible: false, character: null, action: null })}>
                Cancelar
              </Button>
              <Button
                mode="contained"
                onPress={() => {
                  if (confirmModal.action === 'recruit') {
                    handleToggleRecruit(confirmModal.character);
                    showSnackbar(confirmModal.character.recruited 
                      ? 'Personagem dispensado!' 
                      : 'Personagem recrutado!');
                  } else {
                    handleRemoveCharacter(confirmModal.character);
                    showSnackbar('Personagem removido!');
                  }
                  setConfirmModal({ visible: false, character: null, action: null });
                }}
                buttonColor={confirmModal.action === 'remove' ? '#ef5350' : '#66bb6a'}
              >
                Confirmar
              </Button>
            </View>
          </Modal>
        </Portal>

        <Snackbar
          visible={snackbar.visible}
          onDismiss={() => setSnackbar({ visible: false, message: '' })}
          duration={2000}
        >
          {snackbar.message}
        </Snackbar>
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    padding: 16,
    gap: 16,
  },
  filter: {
    marginBottom: 8,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.roundness,
    elevation: 2,
    padding: 8,
  },
  modal: {
    backgroundColor: theme.colors.surface,
    margin: 20,
    padding: 24,
    borderRadius: theme.roundness,
    elevation: 4,
  },
  modalTitle: {
    marginBottom: 16,
    fontWeight: 'bold',
    color: theme.colors.primary,
    fontSize: 20,
  },
  modalText: {
    marginBottom: 24,
    color: theme.colors.text,
    lineHeight: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
});
