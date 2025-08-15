const userTab = document.querySelector("[data-userweather]");
const searchTab = document.querySelector("[data-searchweather]");
const userContainer = document.querySelector(".weather-container");
const grantAccessContainer = document.querySelector(".grant-container");
const searchForm = document.querySelector("[data-searchform]");
const loadingScreen = document.querySelector("[data-loadingContainer]");
const userInfoContainer = document.querySelector(".user-info-container");

//https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}

let currentTab = userTab;
const Api_key = "7d0eb36c6bb64e444d91ebd9de8d73c1";
currentTab.classList.add("current-Tab");
getfromSessionStorage();

function switchTab(clickedTab) {
    if (currentTab !== clickedTab) {
        // Remove 'current-Tab' class from currentTab
        currentTab.classList.remove("current-Tab");
        
        // Update currentTab to clickedTab
        currentTab = clickedTab;
        
        // Add 'current-Tab' class to clickedTab
        currentTab.classList.add("current-Tab");

        // Check if searchForm does not have 'active' class
        if (!searchForm.classList.contains("active")) {
            // Actions when searchForm does not have 'active' class
            grantAccessContainer.classList.remove("active");
            console.log("Switching to search tab");
            userInfoContainer.classList.remove("active");
            searchForm.classList.add("active");
        } else {
            // Actions when searchForm already has 'active' class
            console.log("Switching to user info tab");
            searchForm.classList.remove("active");
            userInfoContainer.classList.add("active");
            getfromSessionStorage(); // Assuming this function handles session storage retrieval
        }
    }
}



userTab.addEventListener("click", () =>{
    switchTab(userTab);
    console.log("here it is not working1");

});

searchTab.addEventListener("click", () =>{
    switchTab(searchTab);
});

function getfromSessionStorage(){
    const localCoordinates = sessionStorage.getItem("user-coordinates");
    console.log(localCoordinates);
    if(!localCoordinates){
        //agar local coordinates nhi mile 
        grantAccessContainer.classList.add("active");
    }else{
        const coordinates =JSON.parse(localCoordinates);
        fetchUserWeatherInfo(coordinates);
    }
}

async function fetchUserWeatherInfo(coordinates){
    const {lat , lon} =coordinates;
    grantAccessContainer.classList.remove("active");
    loadingScreen.classList.add("active");
    console.log(lat , lon);

    try{
        const response = await fetch (`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=7d0eb36c6bb64e444d91ebd9de8d73c1&units=metric`);
    
        const data = await response.json();
        console.log(data);
        console.log("yha andar nhi aaya");
        loadingScreen.classList.remove("active");
        userInfoContainer.classList.add("active");
        randerWeatherInfo(data);
    }catch(err){
        loadingScreen.classList.remove("active");
        console.log("error aa rha h");
    }

}

function randerWeatherInfo(weatherInfo){
    // firstly we have to fetch the html element
    const cityName = document.querySelector("[data-cityName]");
    const countryIcon = document.querySelector("[data-countryicon]");
    const decs = document.querySelector("[data-weatherDesc]");
    const weatherIcon = document.querySelector("[data-weatherIcon]");
    const temp = document.querySelector("[data-temp]");
    const windSpeed = document.querySelector("[data-windspeed]");
    const humidity = document.querySelector("[data-humidity]");
    const cloudiness = document.querySelector("[data-clouds]"); 

    console.log(weatherInfo);

    console.log("City Name:", weatherInfo?.name);
    console.log("Country:", weatherInfo?.sys?.country);
    console.log("Description:", weatherInfo?.weather?.[0]?.description);
    console.log("Weather Icon:", weatherInfo?.weather?.[0]?.icon);
    console.log("Temperature:", weatherInfo?.main?.temp);
    console.log("Wind Speed:", weatherInfo?.wind?.speed);
    console.log("Humidity:", weatherInfo?.main?.humidity);
    console.log("Cloudiness:", weatherInfo?.clouds?.all);

    cityName.innerText = weatherInfo?.name;
    countryIcon.src = `https://flagcdn.com/144x108/${weatherInfo?.sys?.country.toLowerCase()}.png`;
    decs.innerText = weatherInfo?.weather?.[0]?.description;
    weatherIcon.src = `http://openweathermap.org/img/w/${weatherInfo?.weather?.[0]?.icon}.png`;
    temp.innerText = `${weatherInfo?.main?.temp} °C`;
    windSpeed.innerText = `${weatherInfo?.wind?.speed} m/s`;
    humidity.innerText = `${weatherInfo?.main?.humidity} %`;
    cloudiness.innerText = `${weatherInfo?.clouds?.all}%`;

}

function getLocation() {
    if(navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    }
    else {
        //HW - show an alert for no gelolocation support available
    }
}

function showPosition(position) {

    const userCoordinates = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
    }
    console.log(userCoordinates);
    sessionStorage.setItem("user-coordinates", JSON.stringify(userCoordinates));
    fetchUserWeatherInfo(userCoordinates);

}

const grantAccessButton = document.querySelector("[data-grantaccess]");
grantAccessButton.addEventListener("click",getLocation);

const searchInput =  document.querySelector("[data-searchinput]");

searchForm.addEventListener("submit" , (e)  => {
    e.preventDefault();

    let citynName = searchInput.value;
    console.log(citynName);
    if(citynName === ""){
        return;
    }
    else{
        fetchSearchWeatherInfo(citynName);  
    }
   
});

async function fetchSearchWeatherInfo(city){
    loadingScreen.classList.add("active");
    userInfoContainer.classList.remove("active");
    grantAccessContainer.classList.remove("active");

    try {
        const response = await fetch (`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=7d0eb36c6bb64e444d91ebd9de8d73c1&units=metric`);
        console.log(city);
        const data = await response.json(); // Await here to get the actual JSON data
        console.log(data);
        loadingScreen.classList.remove("active");
        userInfoContainer.classList.add("active");
        randerWeatherInfo(data);
    } catch (err) {
        console.error('Error fetching weather data:', err);
       
    }
    
}