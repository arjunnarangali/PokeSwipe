import React from 'react';
import {
  View, Text, FlatList, StyleSheet, TouchableOpacity, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SvgUri, Svg, Path } from 'react-native-svg';
import { usePokemonContext } from '../context/PokemonContext';
import { useTheme } from '../hooks/useTheme';
import { typography } from '../theme/typography';
import ThemeToggle from '../components/ThemeToggle';

const { width } = Dimensions.get('window');
const GRID_PADDING = 20;
const ITEM_SPACING = 15;
// Card size for 2 columns
const CARD_SIZE = (width - (GRID_PADDING * 2) - ITEM_SPACING) / 2;

interface LikedScreenProps {
  navigation: any;
}

const LikedScreen: React.FC<LikedScreenProps> = ({ navigation }) => {
  const { likedPokemon, removeLiked } = usePokemonContext();
  const { colors } = useTheme();

  const textColor = colors.text;
  const bgColor = colors.background;
  const cardBg = colors.pokemonCardBg;
  const borderColor = colors.text;

  // Render each liked pokemon in a grid
  const renderItem = ({ item }: { item: any }) => (
    <View style={[styles.miniCard, { backgroundColor: cardBg, borderColor: borderColor }]}>
      {/* X Button to remove from favorites */}
      <TouchableOpacity 
        style={[styles.removeButton, { borderColor: borderColor }]}
        onPress={() => removeLiked(item.id)}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Svg width={12} height={12} viewBox="0 0 12 12" fill="none">
          <Path 
            d="M9 3L3 9M3 3L9 9" 
            stroke={textColor} 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </Svg>
      </TouchableOpacity>
      
      <SvgUri width={100} height={100} uri={item.imageUrl} />
      
      <Text style={[styles.pokemonName, { color: textColor }]}>
        {item.name.toUpperCase()}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
      {/* Top Bar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          {/* Back Icon */}
          <View style={[styles.circleButton, { borderColor: borderColor }]}>
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
              <Path
                d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"
                fill={textColor}
              />
            </Svg>
          </View>
        </TouchableOpacity>
        
        <View style={styles.titleContainer}>
          <Text style={[styles.logoText, { color: '#FFCB05', textShadowColor: '#3B4CCA' }]}>
            PokéApi
          </Text>
          <Text style={[styles.subtitle, { color: textColor }]}>
            Pokémon you have liked ❤️
          </Text>
        </View>
        
        <ThemeToggle />
      </View>

      {likedPokemon.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🔍</Text>
          <Text style={[styles.emptyText, { color: textColor }]}>No Pokémon liked yet!</Text>
          <Text style={styles.emptySubtext}>Start swiping to build your team</Text>
        </View>
      ) : (
        <FlatList
          data={likedPokemon}
          renderItem={renderItem}
          keyExtractor={item => item.id.toString()}
          numColumns={2}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 10,
  },
  backButton: {
    marginTop: 5,
  },
  circleButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    alignItems: 'center',
    flex: 1,
  },
  logoText: {
    fontFamily: typography.headerFontFamily,
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 1,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '500', 
    fontFamily: typography.fontFamily, 
  },
  grid: { 
    paddingHorizontal: GRID_PADDING, 
    paddingTop: 10,
    paddingBottom: 20,
  },
  row: { 
    justifyContent: 'space-between', 
    marginBottom: ITEM_SPACING 
  },
  miniCard: {
    width: CARD_SIZE,
    aspectRatio: 0.9, 
    borderRadius: 20,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    position: 'relative',
  },
  removeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  pokemonName: {
    fontSize: 14,
    marginTop: 10,
    letterSpacing: 0.5,
    textAlign: 'center',
    fontFamily: typography.fontFamilyBold,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyEmoji: {
    fontSize: 60,
    marginBottom: 20,
  },
  emptyText: {
    fontSize: 20,
    marginBottom: 10,
    fontFamily: typography.fontFamilyBold,
  },
  emptySubtext: {
    fontSize: 16,
    color: '#888',
    fontFamily: typography.fontFamily,
  },
});

export default LikedScreen;
