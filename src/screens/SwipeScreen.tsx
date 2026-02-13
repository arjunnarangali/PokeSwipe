import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, FlatList, Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import PokemonCard from '../components/PokemonCard';
import { fetchPokemonList } from '../api/pokemonApi';
import { usePokemonContext } from '../context/PokemonContext';
import { Pokemon } from '../types/pokemon';
import { useTheme } from '../hooks/useTheme';
import { typography } from '../theme/typography';
import ThemeToggle from '../components/ThemeToggle';

const { width } = Dimensions.get('window');

interface SwipeScreenProps {
  navigation: any;
}

const SwipeScreen: React.FC<SwipeScreenProps> = ({ navigation }) => {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const flatListRef = useRef<FlatList>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const loadingRef = useRef(false);

  const { likedPokemon, addLiked, addSeen } = usePokemonContext();
  const { colors } = useTheme();

  // Fetch more pokemon from API
  const loadPokemons = useCallback(async (currentOffset: number) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const newPokemons = await fetchPokemonList(5, currentOffset);
      setPokemonList(prev => [...prev, ...newPokemons]);
      setOffset(currentOffset + 5);
    } catch (e) {
      console.error(e);
      setError('Failed to load Pokémon. Tap to retry.');
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }, []);

  // Load first batch on start
  useEffect(() => {
    loadPokemons(0);
  }, [loadPokemons]);

  // Save to liked list and move next
  const handleLike = (pokemon: Pokemon) => {
    addLiked(pokemon);
    addSeen(pokemon.id);
    handleNext();
  };

  // Just move next without saving
  const handleDislike = (pokemon: Pokemon) => {
    addSeen(pokemon.id);
    handleNext();
  };

  // Move to the next card and load more if needed
  const handleNext = () => {
    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    
    // Slide to next card
    if (nextIndex < pokemonList.length) {
       flatListRef.current?.scrollToIndex({ index: nextIndex, animated: false });
    }

    // If we are near the end, fetch more pokemon
    if (nextIndex >= pokemonList.length - 2) {
      loadPokemons(offset);
    }
  };

  // Render a single pokemon card
  const renderItem = ({ item, index }: { item: Pokemon, index: number }) => {
    // We pass the next pokemon to show it in the background
    const nextPokemon = pokemonList[index + 1];
    
    return (
      <View style={{ width: width, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <PokemonCard 
          pokemon={item} 
          nextPokemon={nextPokemon}
          onLike={() => handleLike(item)}
          onDislike={() => handleDislike(item)}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Bar with Toggle, Title, and Liked Counter */}
      <View style={styles.header}>
        <ThemeToggle />
        
        <Text style={[styles.logoText, { color: '#FFCB05', textShadowColor: '#3B4CCA' }]}>
          PokéApi
        </Text>
        
        <TouchableOpacity
          onPress={() => navigation.navigate('Liked')}
          style={styles.likedCounter}
        >
          <Text style={styles.likedCountText}>
            ❤️ {likedPokemon.length}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Main Swipe Area */}
      <View style={styles.cardArea}>
        {pokemonList.length === 0 && loading ? (
          <ActivityIndicator size="large" color={colors.pokemonLike} />
        ) : error ? (
          <TouchableOpacity onPress={() => loadPokemons(offset)}>
            <Text style={styles.errorText}>{error}</Text>
          </TouchableOpacity>
        ) : (
          <FlatList
            ref={flatListRef}
            data={pokemonList}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            horizontal
            pagingEnabled
            scrollEnabled={false} // Swipe is handled by gestures in the card
            showsHorizontalScrollIndicator={false}
            getItemLayout={(data, index) => (
              { length: width, offset: width * index, index }
            )}
            initialNumToRender={2}
            maxToRenderPerBatch={2}
            windowSize={3}
            removeClippedSubviews={false}
            style={{ flex: 1 }}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    zIndex: 10,
  },
  logoText: {
    fontSize: 32,
    letterSpacing: 1,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
    fontFamily: typography.headerFontFamily,
  },
  likedCounter: {
    backgroundColor: '#FCE4EC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E91E63',
  },
  likedCountText: {
    fontSize: 14,
    color: '#E91E63',
    fontFamily: typography.fontFamilyBold,
  },
  cardArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 40, 
  },
  errorText: {
    color: '#F44336',
    fontFamily: typography.fontFamily,
    fontSize: 16,
    textAlign: 'center',
  },
});

export default SwipeScreen;
