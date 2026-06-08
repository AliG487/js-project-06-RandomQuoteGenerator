# Inspirational Quotes App

![Status](https://img.shields.io/badge/status-completed-brightgreen)
![Level](https://img.shields.io/badge/level-beginner-yellow)

## 📋 Description

Display a random inspirational quote and author. Each time the user clicks a button, a new random quote appears. Users can share quotes on social media.

**Live Demo:** [View Live](https://alig487.github.io/js-project-06-RandomQuoteGenerator/)

## ✨ Features

- ✅ Quote display
- ✅ Button for new quote
- ✅ Button for sharing the quote on X (Twitter)
- ✅ Responsive design

## 🎯 Technologies Used

- **HTML5** - Page structure
- **CSS3** - Styling
- **Vanilla JavaScript** - DOM manipulation and logic

## 📸 Screenshots

![Screenshot 1](img/Screenshot-1.png)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/AliG487/js-project-06-RandomQuoteGenerator

# Navigate to project folder
cd js-project-06-RandomQuoteGenerator

# Open in browser
# Method 1: Direct open
open index.html

# Method 2: Using Python server
python -m http.server 8000
# Visit http://localhost:8000

# Method 3: VS Code Live Server
# Right-click index.html → Open with Live Server
```

## 📖 How to Use

1. Open the application in your browser
2. See an ispirational quote
3. Click "New Quote" button to see another quote
4. Click "Share on X" button to share the quote on X(Twitter)

## 🎓 Key Concepts Learned

- **Array of Objects** - How to access arrays and get objects out of it.
- **Random Numbers** - How to generate randomn numbers using `Math.random()`
- **Template Literals** - How to use template literals
- **Objects** - How to access object properties
- **ES6 Modules** - How to work with ES6 modules. How to import and export data using modules

## 🔄 Challenges Faced

### Challenge: sharing quote on social media

```javascript
shareBtn.addEventListener("click", () => {
  const twitterUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(quoteBody.innerText)}${encodeURIComponent(quoteAuthor.innerText)}`
  window.open(twitterUrl, "_blank", "width=600,height=400")
})
```

## 📚 Files Explained

- `index.html` - HTML structure with input field and greeting display
- `style.css` - Styling with gradient background
- `script.js` - JavaScript logic for greeting functionality

## ✅ Features Breakdown

| Feature              | Implementation                                      |
| -------------------- | --------------------------------------------------- |
| Quote Display        | `querySelector()` and `innerText`                   |
| New Quote Generation | `Math.random()`, Array access and object properties |
| Tweeting the quote   | `window.open()`                                     |

## 🔮 Future Improvements

1. **Social Media Sharing** - Add functionality to share tweet on multiple social media platforms
1. **API Support** - Fetch quotes from an API

## 🎯 Learning Outcomes

This project helped me understand:

- ✅ Array Selection
- ✅ Random number generation
- ✅ How to access object properties

## 📝 License

MIT License - Feel free to use this project!

## 👨‍💻 Author

**Gohar Ali**

- GitHub: [@AliG487](https://github.com/AliG487)
- Email: engr.ali487@gmail.com

---

Made with ❤️ by Gohar Ali
