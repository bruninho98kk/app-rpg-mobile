import { Platform } from 'react-native';

const initialCharacters = [
  { id: 1, name: '🧙‍♂️ Gandalf o Mago', recruited: 0 },
  { id: 2, name: '⚔️ Aragorn o Guerreiro', recruited: 1 },
  { id: 3, name: '🏹 Legolas o Arqueiro', recruited: 0 }
];

class StorageService {
  constructor() {
    this.isWeb = Platform.OS === 'web';
    if (this.isWeb) {
      // Inicializar localStorage se não existir
      const stored = window.localStorage.getItem('characters');
      if (!stored) {
        window.localStorage.setItem('characters', JSON.stringify(initialCharacters));
      }
    }
  }

  async initialize() {
    if (this.isWeb) {
      // Garantir que temos dados no localStorage
      const stored = window.localStorage.getItem('characters');
      if (!stored) {
        window.localStorage.setItem('characters', JSON.stringify(initialCharacters));
      }
    }
  }

  async getCharacters() {
    if (this.isWeb) {
      const stored = window.localStorage.getItem('characters');
      return stored ? JSON.parse(stored) : initialCharacters;
    }
    return initialCharacters;
  }

  async addCharacter(name) {
    if (this.isWeb) {
      const characters = await this.getCharacters();
      const newCharacter = {
        id: Date.now(),
        name,
        recruited: 0
      };
      characters.unshift(newCharacter);
      window.localStorage.setItem('characters', JSON.stringify(characters));
    }
  }

  async toggleRecruit(character) {
    if (this.isWeb) {
      const characters = await this.getCharacters();
      const index = characters.findIndex(c => c.id === character.id);
      if (index !== -1) {
        characters[index].recruited = character.recruited ? 0 : 1;
        window.localStorage.setItem('characters', JSON.stringify(characters));
      }
    }
  }

  async removeCharacter(character) {
    if (this.isWeb) {
      const characters = await this.getCharacters();
      const filtered = characters.filter(c => c.id !== character.id);
      window.localStorage.setItem('characters', JSON.stringify(filtered));
    }
  }
}

export const storageService = new StorageService();
