# Chef Claude App

An intelligent AI-powered recipe generator that creates personalized recipes based on the ingredients you have on hand. Simply input your available ingredients, and the app generates creative recipe suggestions using advanced AI models.

## Live Demo
https://chef-claude-app-wine.vercel.app/

## 🌟 Features

- **AI Recipe Generation**: Generates custom recipes using Hugging Face's Qwen2.5 AI model
- **Ingredient Input**: Add ingredients dynamically with an intuitive form interface
- **Markdown Formatted Recipes**: Recipes are returned in formatted markdown for easy reading
- **Real-time Updates**: Smooth scrolling to newly generated recipes
- **Responsive Design**: Clean, user-friendly interface built with React
- **Fast Build Process**: Powered by Vite for rapid development and optimized production builds

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **Hugging Face API Token** (get one from [huggingface.co](https://huggingface.co))

## 🚀 Installation

1. **Clone the repository** (or download the project)
   ```bash
   git clone https://github.com/yourusername/chef-claude-app.git
   cd chef-claude-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory and add:
   ```
   HF_ACCESS_TOKEN=your_hugging_face_api_token_here
   ```

## 🏃 Getting Started

### Development Mode

Start the development server with hot module reloading:
```bash
npm run dev
```

The application will open in your browser at `http://localhost:5173`

### Production Build

Build the project for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Code Quality

Run ESLint to check code quality:
```bash
npm run lint
```

## 💡 Usage

1. **Launch the App**: Start the development server using `npm run dev`
2. **View Default Ingredients**: The app comes with default ingredients (Chicken, Corn, Rice, Meat, Oregano, etc.)
3. **Add Ingredients**: Type an ingredient name in the input field and press Enter to add it
4. **Generate Recipe**: Click the "Generate Recipe" button to create a recipe based on your ingredients
5. **View Recipe**: The generated recipe will appear below in formatted markdown

## 📁 Project Structure

```
chef-claude-app/
├── api/
│   └── recipe.js              # Backend API handler for recipe generation
├── src/
│   ├── components/
│   │   ├── Header.jsx         # App header component
│   │   ├── Main.jsx           # Main ingredient & recipe management
│   │   ├── IngredientList.jsx # Display list of ingredients
│   │   └── ClaudeRecipe.jsx   # Display formatted recipe
│   ├── ai.js                  # AI service integration with Hugging Face
│   ├── App.jsx                # Main app component
│   ├── index.css              # Global styles
│   └── main.jsx               # React app entry point
├── public/                    # Static assets
├── index.html                 # HTML entry point
├── package.json               # Project dependencies
├── vite.config.js            # Vite configuration
└── eslint.config.js          # ESLint rules
```

## 🛠 Tech Stack

- **Frontend**: React 19.2.6, React DOM 19.2.6
- **Build Tool**: Vite 8.0.12
- **Styling**: CSS
- **Markdown**: react-markdown 10.1.0
- **AI Integration**: Hugging Face Inference API
- **Linting**: ESLint 10.3.0
- **Package Manager**: npm

## 🔌 API Integration

The app uses the **Hugging Face Inference API** with the **Qwen2.5-7B-Instruct** model through the Together provider. The backend API endpoint (`/api/recipe`) accepts a POST request with an array of ingredients and returns a markdown-formatted recipe.

### API Request
```json
{
  "ingredients": ["chicken", "garlic", "rice"]
}
```

### API Response
```json
{
  "recipe": "# Recipe Title\n\n## Ingredients\n...\n## Instructions\n..."
}
```

## 🐛 Troubleshooting

- **API Token Error**: Ensure your `HF_ACCESS_TOKEN` is correctly set in the `.env.local` file
- **Build Issues**: Delete `node_modules` and `package-lock.json`, then run `npm install` again
- **Port Already in Use**: Vite will automatically use the next available port, or specify a custom port with `npm run dev -- --port 3000`

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request with improvements or bug fixes.

## 📧 Support

For questions or issues, please open a GitHub issue or contact the project maintainer.

---

**Happy Cooking! 🍳**
