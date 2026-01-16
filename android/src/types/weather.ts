export interface WeatherResponse {
    name: string;  //city name
    main: {
        temp: number;
        humidity: number;
    };
    weather: {
        main: string;
        description: string;
        icon: string;
    } [];
    wind: {
        speed: number;
    };
}