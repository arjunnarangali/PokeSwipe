import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Dimensions, StatusBar
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { typography } from '../theme/typography';
import { useTheme } from '../hooks/useTheme';
import ThemeToggle from '../components/ThemeToggle';

const { width } = Dimensions.get('window');
const CARD_WIDTH = Math.min(width * 0.85, 380);
const CARD_HEIGHT = 550;

interface WelcomeScreenProps {
  navigation: any;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  const { colors: theme, isDark } = useTheme();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

      <View style={styles.cardContainer}> 
        {/* Background Stack Layers for visual depth */}
        <View style={[
            styles.stackLayerBase, 
            styles.stackLayer3, 
            { borderColor: theme.text, backgroundColor: theme.stackLayer1 }
        ]} />
        <View style={[
            styles.stackLayerBase, 
            styles.stackLayer2, 
            { borderColor: theme.text, backgroundColor: theme.stackLayer2 }
        ]} />

        {/* Main Info Card */}
        <View style={[
            styles.card, 
            { backgroundColor: theme.pokemonCardBg, borderColor: theme.text }
        ]}>
            <View style={styles.header}>
              <ThemeToggle />
            </View>

            {/* Heart Decoration */}
            <View style={[styles.heartBadge, { backgroundColor: theme.accent }]}>
               <Text style={[styles.heartText, { color: theme.heartText }]}>🤍</Text>
            </View>

            <View style={styles.contentWrapper}>
                <Text style={[styles.title, { color: theme.text }]}>
                    How to Play PokéSwipe
                </Text>

                {/* Game Instructions */}
                <View style={styles.instructionsContainer}>
                    <Text style={[styles.instruction, { color: theme.text }]}>
                        Pokémon Appear One at a Time
                    </Text>
                    <Text style={[styles.instruction, { color: theme.text }]}>
                        Choose "Like" or "Dislike"
                    </Text>
                    <Text style={[styles.instruction, { color: theme.text }]}>
                        Build Your Favorite Team
                    </Text>
                </View>
            </View>

            {/* Start Button */}
            <TouchableOpacity
                style={[styles.ctaButton, { backgroundColor: theme.pokemonLike, borderColor: theme.text }]}
                onPress={() => navigation.navigate('Swipe')}
                activeOpacity={0.8}
            >
                <Text style={[styles.ctaText, { color: theme.text }]}>Let's Go!</Text>
            </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    position: 'absolute',
    top: 30,
    left: 30,
    zIndex: 10,
  },
  cardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  stackLayerBase: {
    position: 'absolute',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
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
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    zIndex: 1,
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
  },
  heartText: {
    fontSize: 20,
    letterSpacing: 2,
  },
  contentWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    marginTop: 40, 
  },
  title: {
    fontSize: 24,
    letterSpacing: 2,
    textAlign: 'center',
    fontFamily: typography.headerFontFamily,
    marginBottom: 30,
    lineHeight: 40,
  },
  instructionsContainer: {
    gap: 24, 
    width: '100%',
    paddingHorizontal: 10,
    alignItems: 'flex-start',
  },
  instruction: {
    fontSize: 16,
    letterSpacing: 2,
    textAlign: 'left',
    fontFamily: typography.fontFamily,
    lineHeight: 26,
  },
  ctaButton: {
    width: '100%',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    marginBottom: 10,
  },
  ctaText: {
    fontSize: 18,
    letterSpacing: 2,
    fontFamily: typography.fontFamilyBold,
  },
});

export default WelcomeScreen;
