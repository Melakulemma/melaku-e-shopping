const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
const tempRecipes = [
    { 
        id: 1, 
        title: "መላኩ ስፔሻል (Melaku Special)", 
        price: 450,
        category: "Dinner",
        rating: 5,
        image: "images/melaku.jpg", // Local path
        ingredients: ["የተመረጠ ስጋ", "ሚጥሚጣ", "ቅቤ", "አይብ"]
    },
    { 
        id: 2, 
        title: "ክትፎ (Kitfo)", 
        price: 400,
        category: "Lunch",
        rating: 4,
        image: "images/kitfo.jpg", // Local path
        ingredients: ["የቀይ ስጋ", "ኒጥ ቅቤ", "ሚጥሚጣ", "ኮረሪማ"]
    },
    { 
        id: 3, 
        title: "ሽሮ ፈሰስ (Shiro)", 
        price: 150,
        category: "Fasting",
        rating: 5,
        image: "images/shiro.jpg", // Local path
        ingredients: ["የሽሮ ዱቄት", "ዘይት", "ነጭ ሽንኩርት"]
    },
     { 
        id: 3, 
        title: "ቁርጥ (Kurt)", 
        price: 150,
        category: "lunch",
        rating: 5,
        image: "images/kurt.jpg", // Local path
        ingredients: ["ትኩስ ቀይ ስጋ ከሚጥሚጣና ከአውዜ ጋር የሚቀርብ።"]
    },
     { 
        id: 3, 
        title: "የሸክላ ጥብስ (Shekla Tibs)", 
        price: 150,
        category: "dinner",
        rating: 5,
        image: "images/shekla tibs.jpg", // Local path
        ingredients: ["በጋለ የሸክላ ምጣድ ላይ በከፍተኛ እሳት ተጠብሶ የሚቀርብ።"]
    },
     { 
        id: 3, 
        title: "ፍርፍር (Firfir)", 
        price: 150,
        category: "Breakfast",
        rating: 5,
        image: "images/firfir.jpg", // Local path
        ingredients: ["በሽንኩርትና በበርበሬ ቁልል ተደርጎ በቅቤ የሚሰራ ጣፋጭ ቁርስ።"]
    }
];
app.get('/api/recipes', (req, res) => {
    res.json(tempRecipes);
});

// This tells the server: "Use the port Render gives me, OR use 5000 if I'm on my own computer."
const PORT = process.env.PORT || 5000; 

app.listen(PORT, () => {
    console.log(`🚀 Melaku E-Shopping Server is live on port ${PORT}`);
});