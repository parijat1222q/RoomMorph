# RoomMorph - AI-Powered Interior Design Web App

## Overview
RoomMorph is an AI-powered interior design web application that allows users to upload photos of their rooms, receive style suggestions, and preview furniture in augmented reality (AR). The app leverages various APIs and services to provide a seamless user experience in transforming living spaces.

## Features
- **Image Upload**: Users can upload images of their rooms using a drag-and-drop interface.
- **AI Analysis**: The app analyzes the uploaded image to detect furniture, color schemes, and suggests styles.
- **Design Suggestions**: Users receive AI-generated design suggestions with styled preview images.
- **AR Preview**: Users can view and interact with 3D furniture models in their room using AR.
- **Product Links**: Each suggested item includes a mock or affiliate "Buy Now" button for easy purchasing.

## Tech Stack
- **Frontend**: Next.js, React, TailwindCSS
- **Backend**: Next.js API Routes
- **Database & Auth**: Supabase
- **Image Storage**: Cloudinary
- **AI Processing**: OpenAI Vision API, RoomGPT API or HuggingFace models
- **AR Preview**: Google <model-viewer> Web Component
- **E-commerce**: Mock product data or Amazon Affiliate API

## Getting Started
1. **Clone the Repository**
   ```bash
   git clone https://github.com/parijat1222q/roommorph.git
   cd roommorph
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set Up Environment Variables**
   - Copy `.env.example` to `.env` and fill in the required API keys and configuration settings.

4. **Run the Development Server**
   ```bash
   npm run dev
   ```

5. **Open in Browser**
   Navigate to `http://localhost:3000` to view the application.

## Deployment
RoomMorph can be deployed on Vercel for easy hosting. Follow the instructions on the Vercel documentation to connect your GitHub repository and deploy the app.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments
- Thanks to the developers of the APIs and libraries used in this project.
- Special thanks to Sketchfab for providing free 3D models.
