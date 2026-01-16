import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  PermissionsAndroid,
  Platform
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootStackParamList';
import { getWeatherByCity, getWeatherByCoordinates } from '../api/weatherApi';
import { WeatherResponse } from '../types/weather';
import Geolocation from 'react-native-geolocation-service';
import Loader from '../components/Loader';
import WeatherCard from '../components/WeatherCard';
import Colors from '../constants/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

const HomeScreen = ({ navigation }: Props) => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!city.trim()) {
      Alert.alert('Error', 'Please enter a city name');
      return;
    }

    try {
      setLoading(true);
      const data = await getWeatherByCity(city);
      setWeather(data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch weather');
    } finally {
      setLoading(false);
    }
  };

   const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'App needs access to your location to show weather',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.error('Permission error:', err);
        return false;
      }
    }
    return true;
  };

  const handleCurrentLocation = async () => {
    try {
      // Request permission first
      const hasPermission = await requestLocationPermission();
      
      if (!hasPermission) {
        Alert.alert('Permission Denied', 'Location permission is required to use this feature');
        return;
      }

      setLoading(true);

      // Get current position
      Geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            
            // Fetch weather by coordinates
            const data = await getWeatherByCoordinates(latitude, longitude);
            setWeather(data);
          } catch (error) {
            Alert.alert('Error', 'Failed to fetch weather data');
          } finally {
            setLoading(false);
          }
        },
        (error) => {
          console.error('Location error:', error);
          Alert.alert(
            'Location Error', 
            error.message === 'Location request timed out'
              ? 'Location request timed out. Please try again.'
              : 'Could not get your location. Please check if location services are enabled.'
          );
          setLoading(false);
        },
        { 
          enableHighAccuracy: true, 
          timeout: 15000, 
          maximumAge: 10000 
        }
      );
    } catch (err) {
      console.error('Unexpected error:', err);
      Alert.alert('Error', 'Something went wrong');
      setLoading(false);
    }
  };



  return (
    <View style={styles.container}>

      <TextInput
        placeholder="Enter city name"
        placeholderTextColor="grey"
        value={city}
        onChangeText={setCity}
        style={styles.input}
      />

      <TouchableOpacity style={styles.button} onPress={handleSearch}>
        <Text style={styles.buttonText}>Search Weather</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.locationButton} onPress={handleCurrentLocation}>
        <Text style={styles.locationText}>Use Current Location</Text>
      </TouchableOpacity>

      {loading && <Loader />}

      {weather && <WeatherCard weather={weather} />}
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: Colors.primary, 
  },
  container: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.primaryText,
    marginBottom: 30,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    backgroundColor: Colors.primary,
    borderColor: Colors.border,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    fontSize: 18,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  button: {
    backgroundColor: Colors.primaryButton,
    paddingVertical: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: '600',
  },
  locationButton: {
    marginTop: 8,
    paddingVertical: 4,
  },
  locationText: {
    color: Colors.primaryButton,
    fontSize: 16,
    fontWeight: '500',
  },
});
