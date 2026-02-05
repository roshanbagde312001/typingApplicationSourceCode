// SpeedType - Quotes and Text Content
// Organized by category and difficulty

const typingData = {
    // Easy quotes - Short and simple
    easy: {
        quotes: [
            "The quick brown fox jumps over the lazy dog.",
            "Practice makes perfect in everything you do.",
            "Success is not final, failure is not fatal.",
            "Life is what happens when you are busy making other plans.",
            "The only way to do great work is to love what you do.",
            "In the middle of difficulty lies opportunity.",
            "Believe you can and you are halfway there.",
            "The future belongs to those who believe in their dreams.",
            "It is during our darkest moments that we must focus to see the light.",
            "Do not go where the path may lead, go instead where there is no path and leave a trail."
        ],
        paragraphs: [
            "The sun was setting behind the mountains. The sky turned orange and pink. Birds were flying home. It was a peaceful evening. Everything was quiet and calm.",
            "I love to read books on rainy days. The sound of rain on the window makes me feel cozy. My favorite spot is by the window with a warm cup of tea.",
            "My dog is the best friend anyone could have. He is always happy to see me. We go for walks every morning. He makes my life better in every way.",
            "Learning new things takes time and patience. You cannot rush the process. Every expert was once a beginner. Keep practicing and you will improve.",
            "The ocean is full of mystery and wonder. There are so many creatures living there. Scientists discover new species every year. It is a whole different world under the water."
        ]
    },

    // Medium quotes - Moderate length and complexity
    medium: {
        quotes: [
            "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
            "Two things are infinite: the universe and human stupidity; and I am not yet completely sure about the universe.",
            "Be the change that you wish to see in the world.",
            "In three words I can sum up everything I have learned about life: it goes on.",
            "If you tell the truth, you do not have to remember anything.",
            "A room without books is like a body without a soul.",
            "You miss one hundred percent of the shots you do not take.",
            "Whether you think you can or you think you cannot, you are right.",
            "The greatest glory in living lies not in never falling, but in rising every time we fall.",
            "Life is either a daring adventure or nothing at all."
        ],
        paragraphs: [
            "Technology has changed the way we live and work. We can now communicate with anyone around the world instantly. Information is available at our fingertips. While this brings many benefits, it also presents new challenges that we must learn to navigate.",
            "The art of meditation has been practiced for thousands of years. It helps people find peace and clarity in their busy lives. Many studies have shown its benefits for mental and physical health. Even a few minutes of meditation each day can make a significant difference.",
            "Climate change is one of the most important issues facing our planet. Rising temperatures affect weather patterns, sea levels, and ecosystems around the world. Scientists are working hard to find solutions, but everyone needs to do their part to reduce their environmental impact.",
            "Education is the key to unlocking human potential. When we invest in education, we invest in the future. Quality education should be available to everyone regardless of their background. It empowers individuals and strengthens communities.",
            "The process of learning a new language opens doors to new cultures and perspectives. It challenges your brain and improves memory function. Speaking multiple languages can boost career opportunities and personal growth. The journey may be long, but the rewards are priceless."
        ]
    },

    // Hard quotes - Longer and more complex vocabulary
    hard: {
        quotes: [
            "The only way to do great work is to love what you do. If you have not found it yet, keep looking. Do not settle. As with all matters of the heart, you will know when you find it.",
            "Your time is limited, so do not waste it living someone elses life. Do not be trapped by dogma, which is living with the results of other peoples thinking. Do not let the noise of others opinions drown out your own inner voice.",
            "Success is not how high you have climbed, but how you make a positive difference to the world. The greatest achievement is not in never failing, but in rising every time we fall.",
            "Intelligence without ambition is a bird without wings. True wisdom is knowing that you know nothing. The journey of a thousand miles begins with a single step.",
            "In the depth of winter, I finally learned that within me there lay an invincible summer. The only thing necessary for the triumph of evil is for good men to do nothing."
        ],
        paragraphs: [
            "The Renaissance was a period of immense cultural, artistic, political, and economic rebirth following the Middle Ages. It began in Italy and gradually spread throughout Europe, lasting into the 17th century. This era saw a renewed interest in classical Greek and Roman learning, leading to revolutionary developments in art, science, literature, and philosophy that would shape the modern world.",
            "Artificial intelligence represents one of the most transformative technologies of our time. Machine learning algorithms can now process vast amounts of data and identify patterns that would be impossible for humans to detect. While this technology offers tremendous potential for solving complex problems, it also raises important ethical questions about privacy, employment, and the future of human decision-making.",
            "The human brain remains one of the most mysterious and complex organs in the known universe. It contains approximately 86 billion neurons, each connected to thousands of other neurons. Despite centuries of research, we have barely scratched the surface of understanding how consciousness emerges from neural activity. The quest to unravel this mystery continues to drive neuroscience forward.",
            "Sustainable development aims to meet the needs of the present without compromising the ability of future generations to meet their own needs. This concept requires balancing economic growth, environmental protection, and social equity. Achieving true sustainability demands innovative solutions and a fundamental shift in how we approach resource consumption and waste.",
            "Psychological resilience is the ability to adapt and bounce back from adversity, trauma, or significant stress. While some people seem naturally more resilient, research shows that resilience can be cultivated through various practices such as maintaining positive relationships, developing problem-solving skills, and practicing mindfulness. Building resilience is essential for navigating lifes inevitable challenges."
        ]
    },

    // Code snippets for programmers
    code: {
        easy: [
            // JavaScript
            "const numbers = [1, 2, 3, 4, 5];\nlet sum = 0;\nfor (let num of numbers) {\n  sum += num;\n}",
            // HTML
            "<div class='container'>\n  <h1>Welcome</h1>\n  <p>This is a paragraph.</p>\n</div>",
            // CSS
            ".button {\n  background: blue;\n  color: white;\n  padding: 10px;\n  border: none;\n}",
            // Python
            "def greet(name):\n    return f'Hello, {name}!'\n\nprint(greet('World'))",
            // Java
            "public class Hello {\n  public static void main(String[] args) {\n    System.out.println('Hello');\n  }\n}"
        ],
        medium: [
            // JavaScript
            "function fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}\n\nfor (let i = 0; i < 10; i++) {\n  console.log(fibonacci(i));\n}",
            // React
            "import React, { useState, useEffect } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  useEffect(() => {\n    document.title = `Count: ${count}`;\n  }, [count]);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}",
            // Python
            "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n    \n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance\n    \n    def withdraw(self, amount):\n        if amount > self.balance:\n            return 'Insufficient funds'\n        self.balance -= amount\n        return self.balance",
            // SQL
            "SELECT customers.name, orders.total\nFROM customers\nJOIN orders ON customers.id = orders.customer_id\nWHERE orders.date > '2023-01-01'\nORDER BY orders.total DESC\nLIMIT 10;",
            // TypeScript
            "interface User {\n  id: number;\n  name: string;\n  email: string;\n  role: 'admin' | 'user';\n}\n\nfunction createUser(user: User): User {\n  return { ...user, id: Date.now() };\n}"
        ],
        hard: [
            // JavaScript
            "class LinkedList {\n  constructor() {\n    this.head = null;\n    this.tail = null;\n    this.size = 0;\n  }\n  \n  append(value) {\n    const node = new Node(value);\n    if (!this.head) {\n      this.head = node;\n      this.tail = node;\n    } else {\n      this.tail.next = node;\n      node.prev = this.tail;\n      this.tail = node;\n    }\n    this.size++;\n  }\n  \n  prepend(value) {\n    const node = new Node(value);\n    if (!this.head) {\n      this.head = node;\n      this.tail = node;\n    } else {\n      node.next = this.head;\n      this.head.prev = node;\n      this.head = node;\n    }\n    this.size++;\n  }\n}",
            // Python
            "from functools import lru_cache\nfrom typing import List, Tuple\n\nclass Solution:\n    def coinChange(self, coins: List[int], amount: int) -> int:\n        @lru_cache(None)\n        def dp(remaining: int) -> int:\n            if remaining == 0:\n                return 0\n            if remaining < 0:\n                return float('inf')\n            \n            min_coins = float('inf')\n            for coin in coins:\n                coins_needed = dp(remaining - coin)\n                if coins_needed != float('inf'):\n                    min_coins = min(min_coins, coins_needed + 1)\n            \n            return min_coins\n        \n        result = dp(amount)\n        return result if result != float('inf') else -1",
            // Rust
            "use std::sync::{Arc, Mutex};\nuse std::thread;\nuse std::time::Duration;\n\nstruct Philosopher {\n    name: String,\n    left: usize,\n    right: usize,\n}\n\nimpl Philosopher {\n    fn new(name: &str, left: usize, right: usize) -> Philosopher {\n        Philosopher {\n            name: name.to_string(),\n            left,\n            right,\n        }\n    }\n    \n    fn eat(&self, table: &Table) {\n        let _left = table.forks[self.left].lock().unwrap();\n        thread::sleep(Duration::from_millis(100));\n        let _right = table.forks[self.right].lock().unwrap();\n        println!(\"{} is eating\", self.name);\n        thread::sleep(Duration::from_millis(100));\n        println!(\"{} is done eating\", self.name);\n    }\n}",
            // Go
            "package main\n\nimport (\n    \"context\"\n    \"fmt\"\n    \"time\"\n)\n\ntype Database struct {\n    conn *Connection\n}\n\nfunc (db *Database) Query(ctx context.Context, query string) (*Result, error) {\n    ctx, cancel := context.WithTimeout(ctx, 5*time.Second)\n    defer cancel()\n    \n    result, err := db.conn.Execute(ctx, query)\n    if err != nil {\n        return nil, fmt.Errorf(\"query failed: %w\", err)\n    }\n    \n    return result, nil\n}\n\nfunc main() {\n    db := &Database{conn: NewConnection()}\n    defer db.conn.Close()\n    \n    result, _ := db.Query(context.Background(), \"SELECT * FROM users\")\n    fmt.Println(result)\n}",
            // Complex Algorithm
            "class BinarySearchTree {\n  constructor() {\n    this.root = null;\n  }\n  \n  insert(value) {\n    const newNode = new Node(value);\n    if (!this.root) {\n      this.root = newNode;\n      return;\n    }\n    \n    let current = this.root;\n    while (true) {\n      if (value < current.value) {\n        if (!current.left) {\n          current.left = newNode;\n          return;\n        }\n        current = current.left;\n      } else {\n        if (!current.right) {\n          current.right = newNode;\n          return;\n        }\n        current = current.right;\n      }\n    }\n  }\n  \n  contains(value) {\n    let current = this.root;\n    while (current) {\n      if (value === current.value) return true;\n      if (value < current.value) {\n        current = current.left;\n      } else {\n        current = current.right;\n      }\n    }\n    return false;\n  }\n}"
        ]
    },

    // Custom text storage key
    customTextKey: 'speedtype_custom_text'
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = typingData;
}
