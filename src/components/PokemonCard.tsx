import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { SvgUri } from 'react-native-svg';
import { GestureDetector, Gesture } from 'react-native-gesture-handler';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring, 
  runOnJS,
  interpolate,
  Extrapolation
} from 'react-native-reanimated';
import { Pokemon } from '../types/pokemon';
import TypeBadge from './TypeBadge';
import { typography } from '../theme/typography';
import { useTheme } from '../hooks/useTheme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = Math.min(width * 0.85, 380);
const SWIPE_THRESHOLD = width * 0.25;

interface PokemonCardProps {
  pokemon: Pokemon;
  nextPokemon?: Pokemon; 
  isDark?: boolean; 
  onLike?: () => void;
  onDislike?: () => void;
}

interface CardContentProps {
  data: Pokemon;
  isBackground?: boolean;
  cardBg: string;
  borderColor: string;
  textColor: string;
  actionTextColor: string;
  dislikeColor: string;
  likeColor: string;
  accentColor: string;
  onLike?: () => void;
  onDislike?: () => void;
}

// Separate component for card content to improve performance
const CardContent: React.FC<CardContentProps> = React.memo(({ 
  data, 
  isBackground = false, 
  cardBg, 
  borderColor, 
  textColor,
  actionTextColor,
  dislikeColor,
  likeColor,
  accentColor,
  onLike,
  onDislike 
}) => (
  <View style={[styles.card, { backgroundColor: cardBg, borderColor: borderColor }]}>
     {/* Heart Icon */}
     <View style={[styles.heartBadge, { backgroundColor: accentColor }]}>
      <Text style={styles.heartText}>🤍</Text>
    </View>

    {/* Image */}
    <View style={styles.imageContainer}>
      <SvgUri
        width={240}
        height={240}
        uri={data.imageUrl}
      />
    </View>

    {/* Name */}
    <Text style={[styles.name, { color: textColor }]}>
      {data.name.toUpperCase()}
    </Text>

    {/* Badges for Types and Abilities */}
    <View style={styles.badgesContainer}>
      {data.types.map((type, index) => (
        <TypeBadge key={`type-${index}`} label={type} isType={true} />
      ))}
      {data.abilities.slice(0, 2).map((ability, index) => (
        <TypeBadge key={`ability-${index}`} label={ability} isType={false} />
      ))}
    </View>

    {/* Buttons */}
    <View style={styles.actionsRow}>
      <TouchableOpacity
        style={[styles.actionButton, { borderColor: borderColor, backgroundColor: dislikeColor }]}
        disabled={isBackground} 
        onPress={isBackground ? undefined : onDislike}
        activeOpacity={0.7}
      >
        <Text style={[styles.actionText, { color: actionTextColor }]}>Dislike</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.actionButton, { borderColor: borderColor, backgroundColor: likeColor }]}
        disabled={isBackground} 
        onPress={isBackground ? undefined : onLike}
        activeOpacity={0.7}
      >
        <Text style={[styles.actionText, { color: actionTextColor }]}>Like</Text>
      </TouchableOpacity>
    </View>
  </View>
));

const PokemonCard: React.FC<PokemonCardProps> = ({ pokemon, nextPokemon, onLike, onDislike }) => {
  const { colors } = useTheme();

  // Get colors from theme
  const cardBg = colors.pokemonCardBg;
  const textColor = colors.text;
  const borderColor = colors.text;
  const actionTextColor = colors.text;
  const dislikeColor = colors.pokemonDislike; 
  const likeColor = colors.pokemonLike;
  const accentColor = colors.accent;
  const stackLayer1Color = colors.stackLayer1;
  const stackLayer2Color = colors.stackLayer2;

  // Animation values for swipe position
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  // Reset position when pokemon changes
  useEffect(() => {
    translateX.value = 0;
    translateY.value = 0;
  }, [pokemon.id, translateX, translateY]);

  // Swipe Right Animation (Like)
  const handleLike = () => {
    translateX.value = withSpring(width * 1.5, {}, () => {
      if (onLike) runOnJS(onLike)();
    });
  };

  // Swipe Left Animation (Dislike)
  const handleDislike = () => {
    translateX.value = withSpring(-width * 1.5, {}, () => {
      if (onDislike) runOnJS(onDislike)();
    });
  };

  // Handle Drag Gestures
  const pan = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY;
    })
    .onEnd(() => {
      if (translateX.value > SWIPE_THRESHOLD) {
        // Swiped Right -> Like
        translateX.value = withSpring(width * 1.5, {}, () => {
          if (onLike) runOnJS(onLike)();
        });
      } else if (translateX.value < -SWIPE_THRESHOLD) {
        // Swiped Left -> Dislike
        translateX.value = withSpring(-width * 1.5, {}, () => {
          if (onDislike) runOnJS(onDislike)();
        });
      } else {
        // Didn't swipe far enough -> Reset
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }
    });

  // Calculate rotation based on horizontal swipe distance
  const animatedStyle = useAnimatedStyle(() => {
    const rotate = interpolate(
      translateX.value,
      [-width / 2, 0, width / 2],
      [-15, 0, 15],
      Extrapolation.CLAMP
    );

    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { rotate: `${rotate}deg` },
      ],
    };
  });

  return (
    <View style={styles.container}>
      {/* Background Stack Layers for depth effect */}
      <View style={[styles.stackLayerBase, styles.stackLayer3, { borderColor: borderColor, backgroundColor: stackLayer1Color }]} />
      <View style={[styles.stackLayerBase, styles.stackLayer2, { borderColor: borderColor, backgroundColor: stackLayer2Color }]} />

      {/* Next Card Preview (shows underneath current card) */}
      {nextPokemon && (
        <View key={nextPokemon.id} style={[styles.stackLayerBase, styles.nextCardWrapper]} pointerEvents="none">
          <CardContent 
            data={nextPokemon} 
            isBackground={true} 
            cardBg={cardBg}
            borderColor={borderColor}
            textColor={textColor}
            actionTextColor={actionTextColor}
            dislikeColor={dislikeColor}
            likeColor={likeColor}
            accentColor={accentColor}
          />
        </View>
      )}

      {/* Main Draggable Card */}
      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.animatedContainer, animatedStyle]}>
          <CardContent 
            data={pokemon} 
            cardBg={cardBg}
            borderColor={borderColor}
            textColor={textColor}
            actionTextColor={actionTextColor}
            dislikeColor={dislikeColor}
            likeColor={likeColor}
            accentColor={accentColor}
            onLike={handleLike}
            onDislike={handleDislike}
          />
        </Animated.View>
      </GestureDetector>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  stackLayerBase: {
    position: 'absolute',
    width: CARD_WIDTH,
    height: 550, 
    borderRadius: 24,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF', 
  },
  stackLayer3: {
    transform: [{ scale: 0.9 }], 
    top: 45, 
    zIndex: -3,
    backgroundColor: '#F0F0F0', 
  },
  stackLayer2: {
    transform: [{ scale: 0.95 }],
    top: 25, 
    zIndex: -2,
    backgroundColor: '#FAFAFA',
  },
  nextCardWrapper: {
    zIndex: -1,
    transform: [{ scale: 0.98 }],
    top: 12, 
    borderWidth: 0, 
    backgroundColor: 'transparent',
    height: undefined, 
  },
  animatedContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1, 
  },
  card: {
    width: CARD_WIDTH,
    height: 550, 
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    justifyContent: 'space-between', 
  },
  heartBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0,
  },
  heartText: {
    fontSize: 24,
    color: '#FFF',
  },
  imageContainer: {
    width: 250,
    height: 250,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  name: {
    fontSize: 20,
    letterSpacing: 4,
    marginTop: 0,
    marginBottom: 10,
    fontFamily: typography.fontFamilyBold, 
    textTransform: 'uppercase',
  },
  badgesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
    width: '100%',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: 16,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1.5,
  },
  actionText: {
    fontSize: 14,
    letterSpacing: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
    fontFamily: typography.fontFamilyBold,
  },
});

export default PokemonCard;
