let data = [

{
quote:"The greatest glory in living lies not in never falling, but in rising every time we fall.",
author:"Nelson Mandela",
imgurl:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Nelson_Mandela_1994.jpg",
birthPlace:"Mvezo, South Africa"
},

{
quote:"The way to get started is to quit talking and begin doing.",
author:"Walt Disney",
imgurl:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Walt_Disney_1946.JPG",
birthPlace:"Chicago, Illinois, USA"
},

{
quote:"Your time is limited, so don't waste it living someone else's life.",
author:"Steve Jobs",
imgurl:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Steve_Jobs_Headshot_2010-CROP.jpg",
birthPlace:"San Francisco, California, USA"
},

{
quote:"If life were predictable it would cease to be life, and be without flavor.",
author:"Eleanor Roosevelt",
imgurl:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Eleanor_Roosevelt_portrait_1933.jpg",
birthPlace:"New York City, New York, USA"
},

{
quote:"If you look at what you have in life, you'll always have more.",
author:"Oprah Winfrey",
imgurl:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Oprah_in_2014.jpg",
birthPlace:"Kosciusko, Mississippi, USA"
},

{
quote:"Life is what happens when you're busy making other plans.",
author:"John Lennon",
imgurl:"https://commons.wikimedia.org/wiki/Special:Redirect/file/John_Lennon_1969_(cropped).jpg",
birthPlace:"Liverpool, England"
},

{
quote:"Spread love everywhere you go. Let no one ever come to you without leaving happier.",
author:"Mother Teresa",
imgurl:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Mother_Teresa_1.jpg",
birthPlace:"Skopje, North Macedonia"
},

{
quote:"When you reach the end of your rope, tie a knot in it and hang on.",
author:"Franklin D. Roosevelt",
imgurl:"https://commons.wikimedia.org/wiki/Special:Redirect/file/FDR_1944_Color_Portrait.jpg",
birthPlace:"Hyde Park, New York, USA"
},

{
quote:"Always remember that you are absolutely unique. Just like everyone else.",
author:"Margaret Mead",
imgurl:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Margaret_Mead_1950.jpg",
birthPlace:"Philadelphia, Pennsylvania, USA"
},

{
quote:"Don't judge each day by the harvest you reap but by the seeds that you plant.",
author:"Robert Louis Stevenson",
imgurl:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Robert_Louis_Stevenson_Knox_Series.jpg",
birthPlace:"Edinburgh, Scotland"
}

];


// Display Cards

let container = document.getElementById("quoteContainer");

data.forEach((item) => {

    container.innerHTML += `

    <div class="card">

        <img src="${item.imgurl}" alt="${item.author}">

        <div class="content">

            <p class="quote">"${item.quote}"</p>

            <h2 class="author">${item.author}</h2>

            <p class="place">
                <strong>Birth Place:</strong> ${item.birthPlace}
            </p>

        </div>

    </div>

    `;

});