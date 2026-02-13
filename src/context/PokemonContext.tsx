import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Platform, ToastAndroid, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Pokemon } from '../types/pokemon';

// Define what data and actions are available in the context
interface PokemonContextType {
  likedPokemon: Pokemon[];
  seenIds: number[];
  addLiked: (pokemon: Pokemon) => void;
  addSeen: (id: number) => void;
  removeLiked: (id: number) => void;
  clearAll: () => void;
}

const PokemonContext = createContext<PokemonContextType | undefined>(undefined);

// Keys for saving data to phone storage
const STORAGE_KEY_LIKED = '@pokeswipe_liked';
const STORAGE_KEY_SEEN = '@pokeswipe_seen';

// Provider component that wraps the app to share state
export const PokemonProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [likedPokemon, setLikedPokemon] = useState<Pokemon[]>([]);
  const [seenIds, setSeenIds] = useState<number[]>([]);

  // When the app starts, load saved data from storage
  useEffect(() => {
    const loadData = async () => {
      try {
        const liked = await AsyncStorage.getItem(STORAGE_KEY_LIKED);
        const seen = await AsyncStorage.getItem(STORAGE_KEY_SEEN);
        if (liked) setLikedPokemon(JSON.parse(liked));
        if (seen) setSeenIds(JSON.parse(seen));
      } catch (e) {
        console.error('Failed to load data:', e);
      }
    };
    loadData();
  }, []);

  // Add a pokemon to the liked list and save to storage
  const addLiked = useCallback((pokemon: Pokemon) => {
    // Stop if pokemon is already in the list
    if (likedPokemon.some(p => p.id === pokemon.id)) {
      if (Platform.OS === 'android') {
        ToastAndroid.show('Already in your favorites!', ToastAndroid.SHORT);
      } else {
        Alert.alert('Already Liked', 'This Pokémon is already in your favorites!');
      }
      return;
    }

    // Update state and save to storage
    setLikedPokemon(prev => {
      const updated = [...prev, pokemon];
      AsyncStorage.setItem(STORAGE_KEY_LIKED, JSON.stringify(updated));
      return updated;
    });
  }, [likedPokemon]);

  // Record that a pokemon has been seen
  const addSeen = useCallback((id: number) => {
    setSeenIds(prev => {
      const updated = [...prev, id];
      AsyncStorage.setItem(STORAGE_KEY_SEEN, JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Remove a pokemon from the liked list
  const removeLiked = useCallback((id: number) => {
    setLikedPokemon(prev => {
      const updated = prev.filter(p => p.id !== id);
      AsyncStorage.setItem(STORAGE_KEY_LIKED, JSON.stringify(updated));
      return updated;
    });
  }, []);

  // Delete all saved data
  const clearAll = useCallback(() => {
    setLikedPokemon([]);
    setSeenIds([]);
    AsyncStorage.multiRemove([STORAGE_KEY_LIKED, STORAGE_KEY_SEEN]);
  }, []);

  return (
    <PokemonContext.Provider value={{ likedPokemon, seenIds, addLiked, addSeen, removeLiked, clearAll }}>
      {children}
    </PokemonContext.Provider>
  );
};

// Custom hook to easily use this context in other components
export const usePokemonContext = () => {
  const ctx = useContext(PokemonContext);
  if (!ctx) throw new Error('usePokemonContext must be used within PokemonProvider');
  return ctx;
};
