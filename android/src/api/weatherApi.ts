import { OPEN_WEATHER_API_KEY, OPEN_WEATHER_BASE_URL } from '../constants';

export const getWeatherByCity = async (city: string) => {
  try {
    const response = await fetch(
      `${OPEN_WEATHER_BASE_URL}/weather?q=${city}&appid=${OPEN_WEATHER_API_KEY}&units=metric`
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to fetch weather');
    }

    return await response.json();
  } catch (error: any) {
    console.log('getWeatherByCity Error:', error.message);
    throw error; // rethrow so UI can handle it
  }
};


export const getWeatherByCoordinates = async (lat: number, lon: number) => {
  try {
    const response = await fetch(
      `${OPEN_WEATHER_BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${OPEN_WEATHER_API_KEY}&units=metric`
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to fetch weather');
    }

    return await response.json();
  } catch (error: any) {
    console.log('getWeatherByCoordinates Error:', error.message);
    throw error;
  }
};
