const genre = [
{
    genre: "Romance"
    
},
{
genre: "Sci-fi"
},
{
genre: "Fantasy"
},
{
genre: "Classic"
},
{
genre: "Thriller"
},
{
genre: "Non-fiction"
},
{
genre: "Religious"
}
];

const genreText = document.querySelector("#genre");
const newgenreButton = document.querySelector("#newgenre");

newgenreButton.addEventListener("click",()=>{
   const randomIndex = Math.floor(Math.random() * genre.length); 

   genreText.textContent = `"${genre[randomIndex].genre}`;
});

const page = [
    {
 page: "30pgs"
    },
    {
 page: "50pgs"
    },
     {
 page: "70pgs"
    },
     {
 page: "90pgs"
    }, 
    {
 page: "100pgs"
    }, 
    {
 page: "125pgs"
    }, 
    {
 page: "142pgs"
    },
    {
 page: "150pgs"
    }, 
   {
 page: "200pgs"
    }
];


const pageText = document.querySelector("#page");
const newpageButton = document.querySelector("#newpage");

newpageButton.addEventListener("click",()=>{
   const randomIndex = Math.floor(Math.random() * page.length); 

   pageText.textContent = `"${page[randomIndex].page}`;
});


const time = [
    {
 time: "30min"
    },
    {
 time: "75min"
    },
     {
 time: "1h"
    },
     {
 time: "1.5h"
    }, 
    {
 time: "1.45h"
    }, 
    {
 time: "2h"
    }, 
    {
 time: "2.5h"
    },
    {
 time: "3h"
    }, 
   {
 time: "+3h"
    }
];


const timeText = document.querySelector("#time");
const newtimeButton = document.querySelector("#newtime");

newtimeButton.addEventListener("click",()=>{
   const randomIndex = Math.floor(Math.random() * time.length); 

   timeText.textContent = `"${time[randomIndex].time}`;
});