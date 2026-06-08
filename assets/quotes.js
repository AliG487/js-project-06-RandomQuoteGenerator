const quotes = [
  {
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    quote:
      "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  { quote: "Dream big and dare to fail.", author: "Norman Vaughan" },
  {
    quote:
      "Your time is limited, so don’t waste it living someone else’s life.",
    author: "Steve Jobs",
  },
  {
    quote: "Do what you can, with what you have, where you are.",
    author: "Theodore Roosevelt",
  },
  { quote: "Happiness depends upon ourselves.", author: "Aristotle" },
  { quote: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { quote: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { quote: "Impossible is for the unwilling.", author: "John Keats" },
  { quote: "Stay hungry, stay foolish.", author: "Steve Jobs" },

  {
    quote: "Action is the foundational key to all success.",
    author: "Pablo Picasso",
  },
  { quote: "Great things never come from comfort zones.", author: "Unknown" },
  {
    quote:
      "The harder you work for something, the greater you'll feel when you achieve it.",
    author: "Unknown",
  },
  { quote: "Don’t stop until you’re proud.", author: "Unknown" },
  {
    quote: "Little by little, a little becomes a lot.",
    author: "Tanzanian Proverb",
  },
  {
    quote: "Push yourself, because no one else is going to do it for you.",
    author: "Unknown",
  },
  {
    quote: "Doubt kills more dreams than failure ever will.",
    author: "Suzy Kassem",
  },
  {
    quote: "If opportunity doesn’t knock, build a door.",
    author: "Milton Berle",
  },
  {
    quote: "The secret of getting ahead is getting started.",
    author: "Mark Twain",
  },
  {
    quote:
      "Success usually comes to those who are too busy to be looking for it.",
    author: "Henry David Thoreau",
  },

  {
    quote: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde",
  },
  { quote: "What we think, we become.", author: "Buddha" },
  { quote: "The best way out is always through.", author: "Robert Frost" },
  {
    quote: "Don’t count the days, make the days count.",
    author: "Muhammad Ali",
  },
  { quote: "Nothing will work unless you do.", author: "Maya Angelou" },
  { quote: "Quality is not an act, it is a habit.", author: "Aristotle" },
  {
    quote: "You miss 100% of the shots you don’t take.",
    author: "Wayne Gretzky",
  },
  {
    quote: "Difficulties mastered are opportunities won.",
    author: "Winston Churchill",
  },
  {
    quote: "Every accomplishment starts with the decision to try.",
    author: "John F. Kennedy",
  },
  {
    quote: "Work hard in silence, let success make the noise.",
    author: "Frank Ocean",
  },

  { quote: "Small steps every day lead to big results.", author: "Unknown" },
  {
    quote: "The journey of a thousand miles begins with one step.",
    author: "Lao Tzu",
  },
  {
    quote: "A goal without a plan is just a wish.",
    author: "Antoine de Saint-Exupéry",
  },
  { quote: "You are stronger than you think.", author: "Unknown" },
  { quote: "Failure is success in progress.", author: "Albert Einstein" },
  { quote: "If you want it, work for it.", author: "Unknown" },
  { quote: "Never regret anything that made you smile.", author: "Mark Twain" },
  {
    quote: "Live less out of habit and more out of intent.",
    author: "Unknown",
  },
  { quote: "The best revenge is massive success.", author: "Frank Sinatra" },
  { quote: "Dare to be different.", author: "Unknown" },

  {
    quote: "Success is the sum of small efforts repeated day in and day out.",
    author: "Robert Collier",
  },
  {
    quote: "Do something today that your future self will thank you for.",
    author: "Unknown",
  },
  {
    quote:
      "Discipline is choosing between what you want now and what you want most.",
    author: "Abraham Lincoln",
  },
  { quote: "Never let fear decide your future.", author: "Unknown" },
  {
    quote: "Start where you are. Use what you have. Do what you can.",
    author: "Arthur Ashe",
  },
  {
    quote: "It always seems impossible until it’s done.",
    author: "Nelson Mandela",
  },
  { quote: "One day or day one. You decide.", author: "Unknown" },
  { quote: "Don’t wait for opportunity. Create it.", author: "Unknown" },
  {
    quote: "The future depends on what you do today.",
    author: "Mahatma Gandhi",
  },
  {
    quote: "A little progress each day adds up to big results.",
    author: "Satya Nani",
  },

  {
    quote: "Believe in yourself and all that you are.",
    author: "Christian D. Larson",
  },
  { quote: "Make each day your masterpiece.", author: "John Wooden" },
  {
    quote:
      "The only limit to our realization of tomorrow is our doubts of today.",
    author: "Franklin D. Roosevelt",
  },
  { quote: "Be so good they can’t ignore you.", author: "Steve Martin" },
  { quote: "You become what you believe.", author: "Oprah Winfrey" },
  {
    quote: "Difficult roads often lead to beautiful destinations.",
    author: "Unknown",
  },
  {
    quote:
      "Success is getting what you want. Happiness is wanting what you get.",
    author: "Dale Carnegie",
  },
  {
    quote: "Focus on the step in front of you, not the whole staircase.",
    author: "Unknown",
  },
  {
    quote:
      "Learn as if you will live forever, live like you will die tomorrow.",
    author: "Mahatma Gandhi",
  },
  {
    quote: "Motivation gets you started. Habit keeps you going.",
    author: "Jim Ryun",
  },

  { quote: "You don’t have to be perfect to be amazing.", author: "Unknown" },
  {
    quote: "Energy and persistence conquer all things.",
    author: "Benjamin Franklin",
  },
  { quote: "Success is a journey, not a destination.", author: "Arthur Ashe" },
  { quote: "Take the risk or lose the chance.", author: "Unknown" },
  {
    quote: "The key to success is to focus on goals, not obstacles.",
    author: "Unknown",
  },
  { quote: "Done is better than perfect.", author: "Sheryl Sandberg" },
  {
    quote: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  { quote: "If you can dream it, you can do it.", author: "Walt Disney" },
  { quote: "Progress, not perfection.", author: "Unknown" },
  {
    quote: "Don’t limit your challenges. Challenge your limits.",
    author: "Unknown",
  },

  {
    quote:
      "A river cuts through rock not because of its power, but because of its persistence.",
    author: "Jim Watkins",
  },
  { quote: "Every day is a second chance.", author: "Unknown" },
  { quote: "Great things take time.", author: "Unknown" },
  {
    quote: "The comeback is always stronger than the setback.",
    author: "Unknown",
  },
  { quote: "Nothing worth having comes easy.", author: "Theodore Roosevelt" },
  { quote: "Success begins with self-belief.", author: "Unknown" },
  {
    quote: "Keep your face always toward the sunshine.",
    author: "Walt Whitman",
  },
  { quote: "Do what makes your soul shine.", author: "Unknown" },
  {
    quote: "Don’t be afraid to fail. Be afraid not to try.",
    author: "Michael Jordan",
  },
  { quote: "Your only limit is your mind.", author: "Unknown" },

  { quote: "When nothing goes right, go left.", author: "Unknown" },
  {
    quote: "Be fearless in the pursuit of what sets your soul on fire.",
    author: "Jennifer Lee",
  },
  {
    quote:
      "Success doesn’t come from what you do occasionally, it comes from what you do consistently.",
    author: "Marie Forleo",
  },
  { quote: "You are capable of amazing things.", author: "Unknown" },
  {
    quote:
      "Hardships often prepare ordinary people for an extraordinary destiny.",
    author: "C.S. Lewis",
  },
  {
    quote: "Life begins at the end of your comfort zone.",
    author: "Neale Donald Walsch",
  },
  {
    quote:
      "A champion is defined not by wins but by how they recover when they fall.",
    author: "Serena Williams",
  },
  { quote: "Do what is right, not what is easy.", author: "Roy T. Bennett" },
  { quote: "Success is not for the lazy.", author: "Unknown" },
  { quote: "The best view comes after the hardest climb.", author: "Unknown" },

  { quote: "Your potential is endless.", author: "Unknown" },
  { quote: "Work until your idols become your rivals.", author: "Drake" },
  {
    quote: "Wake up with determination. Go to bed with satisfaction.",
    author: "Unknown",
  },
  {
    quote: "Don’t downgrade your dream just to fit your reality.",
    author: "Unknown",
  },
  { quote: "Be stronger than your excuses.", author: "Unknown" },
  {
    quote:
      "Great things are done by a series of small things brought together.",
    author: "Vincent Van Gogh",
  },
  {
    quote: "Success is what happens after you survive all your mistakes.",
    author: "Anora Lee",
  },
  { quote: "You were born to stand out.", author: "Dr. Seuss" },
  {
    quote:
      "Never give up on something you can’t go a day without thinking about.",
    author: "Winston Churchill",
  },
  { quote: "Believe in the power of yet.", author: "Carol Dweck" },

  {
    quote: "The dream is free. The hustle is sold separately.",
    author: "Unknown",
  },
  {
    quote:
      "Don’t quit. Suffer now and live the rest of your life as a champion.",
    author: "Muhammad Ali",
  },
  { quote: "Be the energy you want to attract.", author: "Unknown" },
  { quote: "Success starts with self-discipline.", author: "Unknown" },
  {
    quote:
      "Keep going. Everything you need will come to you at the perfect time.",
    author: "Unknown",
  },
  { quote: "You are your only competition.", author: "Unknown" },
  {
    quote: "The pain you feel today will be the strength you feel tomorrow.",
    author: "Unknown",
  },
  { quote: "Dream it. Wish it. Do it.", author: "Unknown" },
  {
    quote:
      "The strongest people are not those who show strength in front of us but those who win battles we know nothing about.",
    author: "Unknown",
  },
  { quote: "Stars can’t shine without darkness.", author: "Unknown" },
]

export default quotes
