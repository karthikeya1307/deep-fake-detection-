# DeepFake Detective

This is a Next.js application that uses AI to analyze images and detect potential deepfakes.

## Getting Started

Follow these steps to get the development environment running.

### Prerequisites

Make sure you have Node.js (v18 or later) and npm installed on your machine.

### Installation

1.  Clone the repository:
    ```bash
    git clone <your-repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd <project-directory>
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```
4.  Set up your environment variables. Create a `.env` file in the root of the project and add your Google AI API key:
    ```
    GEMINI_API_KEY=your-api-key-here
    ```

### Running the Development Server

To start the development server, run the following command:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## How to Use

1.  Drag and drop an image file or use the "Choose Image" button to upload an image.
2.  Click the "Analyze Image" button.
3.  The AI will analyze the image and provide a verdict: "Real" or "Likely Deepfake".
4.  Your analysis history for the session will be displayed in the table below.
