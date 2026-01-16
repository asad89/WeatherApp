import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { WeatherResponse } from '../types/weather';
import Colors from '../constants/colors';

type Props = {
  weather: WeatherResponse;
};

const WeatherCard = ({ weather }: Props) => {
  const icon = weather.weather[0].icon;
  const iconUrl = `https://openweathermap.org/img/wn/${icon}@4x.png`;

  const condition = weather.weather[0].main.toLowerCase();

  // Dynamic background based on weather
  const getBackgroundStyle = () => {
    if (condition.includes('cloud')) return styles.cloudyBg;
    if (condition.includes('rain')) return styles.rainyBg;
    if (condition.includes('clear')) return styles.clearBg;
    if (condition.includes('snow')) return styles.snowBg;
    return styles.defaultBg;
  };

  const getCardStyle = () => {
    if (condition.includes('cloud')) return styles.cloudyCard;
    if (condition.includes('rain')) return styles.rainyCard;
    if (condition.includes('clear')) return styles.clearCard;
    if (condition.includes('snow')) return styles.snowCard;
    return styles.defaultCard;
  };

  return (
    <View style={[styles.container, getBackgroundStyle()]}>
      <View style={[styles.card, getCardStyle()]}>

        {/* City */}
        <Text style={styles.city}>{weather.name}</Text>

        {/* Weather Icon */}
        <Image source={{ uri: iconUrl }} style={styles.icon} />

        {/* Temperature */}
        <Text style={styles.temp}>{Math.round(weather.main.temp)}°C</Text>

        {/* Condition */}
        <Text style={styles.condition}>{weather.weather[0].main}</Text>

        {/* Extra Info */}
        <View style={styles.row}>
          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Humidity</Text>
            <Text style={styles.infoValue}>{weather.main.humidity}%</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Wind</Text>
            <Text style={styles.infoValue}>{weather.wind.speed} m/s</Text>
          </View>
        </View>

      </View>
    </View>
  );
};

export default WeatherCard;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    padding: 20,
    borderRadius: 20,
    marginTop: 20,
  },

  /* Backgrounds */
  clearBg: {
    backgroundColor: Colors.clearBg,
  },
  cloudyBg: {
    backgroundColor: Colors.cloudyBg,
  },
  rainyBg: {
    backgroundColor: Colors.rainyBg,
  },
  snowBg: {
    backgroundColor: Colors.SnowBg,
  },
  defaultBg: {
    backgroundColor: Colors.defaultBg,
  },

  /* Cards */
  card: {
    width: '100%',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },

  clearCard: {
    backgroundColor: Colors.clearCard,
  },
  cloudyCard: {
    backgroundColor: Colors.cloudyCard,
  },
  rainyCard: {
    backgroundColor: Colors.rainyCard,
  },
  snowCard: {
    backgroundColor: Colors.snowCard,
  },
  defaultCard: {
    backgroundColor: Colors.defaultcard,
  },

  city: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.primaryText,
  },
  icon: {
    width: 140,
    height: 140,
    marginVertical: 10,
  },
  temp: {
    fontSize: 52,
    fontWeight: '700',
    color: Colors.primaryText,
  },
  condition: {
    fontSize: 20,
    marginBottom: 20,
    color: Colors.secondaryText,
    textTransform: 'capitalize',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  infoBox: {
    width: '48%',
    backgroundColor: Colors.lightCard,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 14,
    color: Colors.secondaryText,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 4,
    color: Colors.primaryText,
  },
});
