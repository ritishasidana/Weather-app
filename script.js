document.addEventListener('DOMContentLoaded', () => {  //This ensures your JavaScript runs only after the full HTML content has loaded.
    const cityinput = document.getElementById("city-input");
    const getweatherbtn = document.getElementById("get-weather-btn");
    const weatherinfo = document.getElementById("weather-info");
    const cityname = document.getElementById("city-name");
    const temperature = document.getElementById("temperature");
    const description = document.getElementById("description");
    const errormessage = document.getElementById("error-message");

    const API_KEY = "e2967f19f6564447f7d9f9ec02f359f9"; //This is API key. It’s required to make weather data requests.

    getweatherbtn.addEventListener('click', async () => {
        const city = cityinput.value.trim();
        if (!city) return;

        try {
            const weatherdata = await fetchweatherdata(city);      //Call the fetchweatherdata() function with the entered city.
            displayweatherdata(weatherdata);              //If successful, display the result using displayweatherdata(). If it fails (e.g., wrong city), catch will show an error message using showerror()
        } catch (error) {                                 //await means: Wait here until the thing is done, then continue."
            showerror();
        }
    });

    async function fetchweatherdata(city) {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`; //q=${city} – the city name entered , appid=${API_KEY} – your API key,  units=metric – to get temperature in Celsius
        const response = await fetch(url);     //Sends a request to the API and waits for the response.
        if (!response.ok) {
            throw new Error("City not found");  // If the response status is not OK, throw an error → goes to the catch block.
        }
        const data = await response.json();
        return data;            
    }
//it's a method that reads the body of the response.
//The body is in JSON format .json() parses this text and converts it into a usable JavaScript object.
//It pauses the code until .json() finishes parsing.
//parsing:- Converting raw JSON text into a usable JavaScript object

    function displayweatherdata(data) {
        const { name, main, weather } = data;  //Extracts the name, main, and weather parts from the data object->Extracts useful parts from the API response
        cityname.textContent = name;
        temperature.textContent = `Temperature: ${main.temp}°C`;
        description.textContent = `Weather: ${weather[0].description}`;
        weatherinfo.classList.remove('hidden');
        errormessage.classList.add('hidden');
    }

    function showerror() {
        weatherinfo.classList.add('hidden');
        errormessage.classList.remove('hidden');
    }
});


