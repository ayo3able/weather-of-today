//Example fetch using pokemonapi.co
document.querySelector('button').addEventListener('click', getFetch)

function getFetch(){
 
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/New%20Jersey?unitGroup=us&key=XCR5JWUBP9LZ3HBGPTMJQ7WV3&contentType=json`

  fetch(url)
      .then(res => res.json()) // parse response as JSON
      .then(data => {
        console.log(data)
     document.querySelector('h2#timezone').innerText = `Time Zone: \n ${data.timezone}`
        
     document.querySelector('h2#currentConditions').innerText = `Current Temp: \n ${data.currentConditions.temp}`

     document.querySelector('h2#sunrise').innerText = `Sunrise: \n ${data.currentConditions.sunrise}`

     document.querySelector('h2#sunset').innerText = `Sunset: \n ${data.currentConditions.sunset}`

//Five Day Forcast

// document.querySelector('.day').style.border = '2px solid black'

const dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
const months =['January','February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

let dayDivs = ['div#day1','div#day2','div#day3','div#day4','div#day5'];

let dayConditions = data.days.slice(1,7).map(day => day.conditions)
let date = data.days.slice(1,7).map(day=> day.datetime)


    for (let i = 0; i < dayDivs.length; i++) {
      
      document.querySelector(`${dayDivs[i]}`).innerText = `${date[i]} \n ${dayConditions[i]}`

      document.querySelector(`${dayDivs[i]}`).style.border = '2px solid black'
    }


      })
      .catch(err => {
          console.log(`error ${err}`)
      });
}






