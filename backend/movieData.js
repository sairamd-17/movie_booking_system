const movies = [
  // Tamil Movies
  {
    title: "Jailer",
    description: "A retired jailer goes on a manhunt to find his son's killers.",
    duration: 168,
    genre: ["Action", "Thriller"],
    language: ["Tamil", "Hindi", "Telugu"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/xvk8qNcYMkVRCXD8FXWAb4M3DjT.jpg",
    banner: "https://image.tmdb.org/t/p/original/xvk8qNcYMkVRCXD8FXWAb4M3DjT.jpg",
    trailer: "https://www.youtube.com/embed/xinh1ixNdYo",
    releaseDate: new Date("2023-08-10"),
    status: "NOW_SHOWING"
  },
  {
    title: "Leo",
    description: "A mild-mannered cafe owner's life is turned upside down when his past comes back to haunt him.",
    duration: 164,
    genre: ["Action", "Thriller"],
    language: ["Tamil", "Hindi", "Telugu"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/pD6sL4vntUOXHmuvJPPZAgvyfd9.jpg",
    banner: "https://image.tmdb.org/t/p/original/pD6sL4vntUOXHmuvJPPZAgvyfd9.jpg",
    trailer: "https://www.youtube.com/embed/Po3jStA673E",
    releaseDate: new Date("2023-10-19"),
    status: "NOW_SHOWING"
  },
  {
    title: "Vikram",
    description: "Members of a black ops team must track and eliminate a gang of masked murderers.",
    duration: 174,
    genre: ["Action", "Thriller"],
    language: ["Tamil", "Hindi", "Telugu"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/ym1dxyOk4jFcSl4Q2zmRrA5BEEN.jpg",
    banner: "https://image.tmdb.org/t/p/original/ym1dxyOk4jFcSl4Q2zmRrA5BEEN.jpg",
    trailer: "https://www.youtube.com/embed/OKBMCL-frPU",
    releaseDate: new Date("2022-06-03"),
    status: "NOW_SHOWING"
  },
  {
    title: "Varisu",
    description: "A son steps up to save his father's business empire from his siblings.",
    duration: 169,
    genre: ["Action", "Drama"],
    language: ["Tamil", "Hindi", "Telugu"],
    rating: "U",
    poster: "https://image.tmdb.org/t/p/w500/2rCgYWV8FeXDpHXYfRnHmXvMPMX.jpg",
    banner: "https://image.tmdb.org/t/p/original/2rCgYWV8FeXDpHXYfRnHmXvMPMX.jpg",
    trailer: "https://www.youtube.com/embed/RlRHRGKP5Oo",
    releaseDate: new Date("2023-01-11"),
    status: "NOW_SHOWING"
  },
  {
    title: "Ponniyin Selvan 2",
    description: "The story continues as the Chola dynasty faces new challenges.",
    duration: 164,
    genre: ["Action", "Drama", "Adventure"],
    language: ["Tamil", "Hindi", "Telugu"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/qNkl9F3WcXCb7IwifMxbGH5E6Jz.jpg",
    banner: "https://image.tmdb.org/t/p/original/qNkl9F3WcXCb7IwifMxbGH5E6Jz.jpg",
    trailer: "https://www.youtube.com/embed/KsH2LA8pCjo",
    releaseDate: new Date("2023-04-28"),
    status: "NOW_SHOWING"
  },

  // Malayalam Movies
  {
    title: "2018",
    description: "The story of the 2018 Kerala floods and the rescue operations.",
    duration: 150,
    genre: ["Drama", "Thriller"],
    language: ["Malayalam", "Tamil"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/5mCjgJi1DXzqCGvlN6wPbbWrSOB.jpg",
    banner: "https://image.tmdb.org/t/p/original/5mCjgJi1DXzqCGvlN6wPbbWrSOB.jpg",
    trailer: "https://www.youtube.com/embed/tOUJcIbdUkE",
    releaseDate: new Date("2023-05-05"),
    status: "NOW_SHOWING"
  },
  {
    title: "Manjummel Boys",
    description: "A group of friends on a trip face unexpected challenges.",
    duration: 135,
    genre: ["Adventure", "Thriller"],
    language: ["Malayalam"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/7ks7A3mAO7twDe8SysPykhcWREJ.jpg",
    banner: "https://image.tmdb.org/t/p/original/7ks7A3mAO7twDe8SysPykhcWREJ.jpg",
    trailer: "https://www.youtube.com/embed/cAzMJg4mZJI",
    releaseDate: new Date("2024-02-22"),
    status: "UPCOMING"
  },
  {
    title: "Lucifer",
    description: "A political thriller about power and succession.",
    duration: 174,
    genre: ["Action", "Thriller"],
    language: ["Malayalam", "Tamil"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/fQJr36LAEqUXZlqnv3CfOO8JC5j.jpg",
    banner: "https://image.tmdb.org/t/p/original/fQJr36LAEqUXZlqnv3CfOO8JC5j.jpg",
    trailer: "https://www.youtube.com/embed/x3HSKRtYRnI",
    releaseDate: new Date("2019-03-28"),
    status: "NOW_SHOWING"
  },

  // Hindi Movies
  {
    title: "Jawan",
    description: "A high-octane action thriller about a man on a mission.",
    duration: 169,
    genre: ["Action", "Thriller"],
    language: ["Hindi", "Tamil", "Telugu"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/v4B0BCpXFrlkqWdXWVBLyd4pCqv.jpg",
    banner: "https://image.tmdb.org/t/p/original/v4B0BCpXFrlkqWdXWVBLyd4pCqv.jpg",
    trailer: "https://www.youtube.com/embed/CEZqJme7gPE",
    releaseDate: new Date("2023-09-07"),
    status: "NOW_SHOWING"
  },
  {
    title: "Pathaan",
    description: "An exiled RAW agent is brought back to stop a terrorist attack.",
    duration: 146,
    genre: ["Action", "Thriller"],
    language: ["Hindi", "Tamil", "Telugu"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/kIHgjAkuzvKBnmdstpBOo4AfZah.jpg",
    banner: "https://image.tmdb.org/t/p/original/kIHgjAkuzvKBnmdstpBOo4AfZah.jpg",
    trailer: "https://www.youtube.com/embed/vqu4z34wENw",
    releaseDate: new Date("2023-01-25"),
    status: "NOW_SHOWING"
  },
  {
    title: "Dunki",
    description: "A heartwarming tale of friendship and illegal immigration.",
    duration: 161,
    genre: ["Comedy", "Drama"],
    language: ["Hindi"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/n1hqbSCtyBAxaXEl1Dj3ipXJAJG.jpg",
    banner: "https://image.tmdb.org/t/p/original/n1hqbSCtyBAxaXEl1Dj3ipXJAJG.jpg",
    trailer: "https://www.youtube.com/embed/Lj_s2rBcRl0",
    releaseDate: new Date("2023-12-21"),
    status: "NOW_SHOWING"
  },
  {
    title: "Animal",
    description: "A son's complex relationship with his father leads to violence.",
    duration: 201,
    genre: ["Action", "Drama"],
    language: ["Hindi", "Tamil", "Telugu"],
    rating: "A",
    poster: "https://image.tmdb.org/t/p/w500/2fS9cpar9rzxixwnRptg4bGmIym.jpg",
    banner: "https://image.tmdb.org/t/p/original/2fS9cpar9rzxixwnRptg4bGmIym.jpg",
    trailer: "https://www.youtube.com/embed/ORMEPJiLDZw",
    releaseDate: new Date("2023-12-01"),
    status: "NOW_SHOWING"
  },

  // English Movies
  {
    title: "Oppenheimer",
    description: "The story of J. Robert Oppenheimer and the atomic bomb.",
    duration: 180,
    genre: ["Drama", "Thriller"],
    language: ["English", "Hindi"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    banner: "https://image.tmdb.org/t/p/original/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    trailer: "https://www.youtube.com/embed/uYPbbksJxIg",
    releaseDate: new Date("2023-07-21"),
    status: "NOW_SHOWING"
  },
  {
    title: "Barbie",
    description: "Barbie and Ken embark on a journey of self-discovery.",
    duration: 114,
    genre: ["Comedy", "Adventure"],
    language: ["English", "Hindi"],
    rating: "U",
    poster: "https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
    banner: "https://image.tmdb.org/t/p/original/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg",
    trailer: "https://www.youtube.com/embed/pBk4NYhWNMM",
    releaseDate: new Date("2023-07-21"),
    status: "NOW_SHOWING"
  },
  {
    title: "The Batman",
    description: "Batman ventures into Gotham City's underworld.",
    duration: 176,
    genre: ["Action", "Crime"],
    language: ["English", "Hindi"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    banner: "https://image.tmdb.org/t/p/original/74xTEgt7R36Fpooo50r9T25onhq.jpg",
    trailer: "https://www.youtube.com/embed/mqqft2x_Aa4",
    releaseDate: new Date("2022-03-04"),
    status: "NOW_SHOWING"
  },

  // Telugu Movies
  {
    title: "RRR",
    description: "A fictional story about two revolutionaries.",
    duration: 187,
    genre: ["Action", "Drama"],
    language: ["Telugu", "Tamil", "Hindi"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg",
    banner: "https://image.tmdb.org/t/p/original/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg",
    trailer: "https://www.youtube.com/embed/GY4CDmUr1pg",
    releaseDate: new Date("2022-03-25"),
    status: "NOW_SHOWING"
  },
  {
    title: "Salaar",
    description: "A gang leader tries to keep a promise made to his dying friend.",
    duration: 175,
    genre: ["Action", "Thriller"],
    language: ["Telugu", "Tamil", "Hindi"],
    rating: "A",
    poster: "https://image.tmdb.org/t/p/w500/ggXzRW0BTjLKu0pOcZqOrRhLYj5.jpg",
    banner: "https://image.tmdb.org/t/p/original/ggXzRW0BTjLKu0pOcZqOrRhLYj5.jpg",
    trailer: "https://www.youtube.com/embed/fVQnqnqVDJE",
    releaseDate: new Date("2023-12-22"),
    status: "NOW_SHOWING"
  },

  // Kannada Movies
  {
    title: "KGF Chapter 2",
    description: "Rocky continues his quest for power and revenge.",
    duration: 168,
    genre: ["Action", "Drama"],
    language: ["Kannada", "Tamil", "Telugu", "Hindi"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/xYBaLMqbZDRyHe5qNyNJVB3UEWR.jpg",
    banner: "https://image.tmdb.org/t/p/original/xYBaLMqbZDRyHe5qNyNJVB3UEWR.jpg",
    trailer: "https://www.youtube.com/embed/JKa05nyUmuQ",
    releaseDate: new Date("2022-04-14"),
    status: "NOW_SHOWING"
  },
  {
    title: "Kantara",
    description: "A tribal warrior's fight against an evil force.",
    duration: 148,
    genre: ["Action", "Thriller"],
    language: ["Kannada", "Tamil", "Telugu", "Hindi"],
    rating: "UA",
    poster: "https://image.tmdb.org/t/p/w500/8FNqy4JfpSPNvZKP5gEHBmPQ1XB.jpg",
    banner: "https://image.tmdb.org/t/p/original/8FNqy4JfpSPNvZKP5gEHBmPQ1XB.jpg",
    trailer: "https://www.youtube.com/embed/8mrVmf239GU",
    releaseDate: new Date("2022-09-30"),
    status: "NOW_SHOWING"
  }
];

module.exports = movies;
