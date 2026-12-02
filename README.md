# ai-resume-analyzer

**Get actionable AI-powered feedback on your resume and improve your chances of landing your next job.**

AI Resume Analyzer is an AI-powered resume analysis application that evaluates resumes against a target job role and provides structured feedback to help job seekers improve their applications.

Upload your resume, provide the job title and description, and receive an AI-generated review covering ATS compatibility, content quality, skills, structure, and tone.

## Features

- **PDF Resume Upload** – Upload resumes in PDF format using drag-and-drop or file selection.
- **AI-Powered Analysis** – Analyze resumes using Puter.js AI capabilities.
- **ATS Compatibility Score** – Get an ATS suitability score with actionable suggestions.
- **Job-Specific Feedback** – Tailor resume analysis using a target job title and description.
- **Detailed Resume Review** – Receive feedback across five categories:
  - ATS compatibility
  - Tone and style
  - Content quality
  - Resume structure
  - Skills relevance
- **Resume Preview** – View the uploaded resume alongside its analysis.
- **Resume History** – Access previously analyzed resumes from the home dashboard.
- **Cloud Storage** – Store resume files and analysis data using Puter.js storage services.

## How It Works

```mermaid
flowchart TD
    A[Upload PDF Resume] --> B[Enter Job Details]
    B --> C[Convert First PDF Page to Image]
    C --> D[Upload Resume and Preview]
    D --> E[Send Resume to Puter AI]
    E --> F[Generate Structured Feedback]
    F --> G[Save Analysis]
    G --> H[Display Resume Review]
```

## Tech Stack

| Category | Technology |
|---|---|
| Frontend | React 19, TypeScript |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4 |
| Build Tool | Vite 6 |
| State Management | Zustand |
| AI Integration | Puter.js AI |
| File Storage | Puter.js File System |
| Data Storage | Puter.js Key-Value Store |
| PDF Processing | PDF.js |
| File Upload | React Dropzone |

## Project Structure

```text
ai-resume-analyzer/
├── app/
│   ├── components/       # Reusable UI components
│   ├── lib/              # Puter integration and utilities
│   ├── routes/           # Application pages
│   │   ├── home.tsx      # Resume dashboard
│   │   ├── upload.tsx    # Resume upload and analysis
│   │   ├── resume.tsx    # Resume review page
│   │   ├── auth.tsx      # Authentication UI
│   │   └── wipe.tsx      # Clear application data
│   ├── app.css           # Global styles
│   └── root.tsx          # Application root
├── constants/
│   └── index.ts          # AI response format and prompts
├── types/
│   └── index.d.ts        # TypeScript interfaces
├── Dockerfile
├── package.json
├── vite.config.ts
└── react-router.config.ts
```

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm
- A browser with JavaScript enabled
- Access to Puter.js services for authentication, AI, and storage

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd ai-resume-analyzer
```

Replace `<YOUR_REPOSITORY_URL>` with your GitHub repository URL.

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal (typically `http://localhost:5173`).

### 4. Use the application

1. Open the application in your browser.
2. Navigate to the resume upload page.
3. Enter the company name (optional), target job title, and job description.
4. Upload a PDF resume (maximum 20 MB).
5. Click **Analyze Resume**.
6. Wait for the AI analysis to complete.
7. Review your ATS score and detailed improvement suggestions.

## AI Analysis

The application uses Puter.js to send resume content and analysis instructions to an AI model.

The analysis prompt considers the target job title and job description when generating feedback.

The expected response follows a structured JSON format:

| Category | What It Evaluates |
|---|---|
| Overall Score | Overall resume quality |
| ATS | Applicant Tracking System suitability |
| Tone & Style | Professional language and presentation |
| Content | Relevance, clarity, and quality of information |
| Structure | Organization and readability |
| Skills | Alignment with the target role |

Each category includes a score and suggestions identifying strengths or areas that need improvement.

## Storage and Data Handling

AI Resume Analyzer uses Puter.js services rather than a custom backend database.

- **Puter Authentication** – Handles user authentication.
- **Puter File System** – Stores uploaded PDF resumes and generated preview images.
- **Puter Key-Value Store** – Stores resume metadata and AI-generated feedback.

Resume records are associated with generated unique IDs and retrieved from the key-value store.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the production application |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Run React Router type generation and TypeScript checks |

## Docker

A Dockerfile is included for building and running the application.

Build the image:

```bash
docker build -t ai-resume-analyzer .
```

Run the container:

```bash
docker run -p 3000:3000 ai-resume-analyzer
```

The application must still be able to load Puter.js and access its external services from the browser.

## Future Improvements

- Add support for DOCX resumes.
- Improve job-description matching and keyword analysis.
- Provide more detailed ATS optimization recommendations.
- Add resume improvement and rewriting suggestions.
- Support downloadable resume analysis reports.
- Improve error handling and upload progress feedback.
- Add more comprehensive automated tests.

## Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your implementation.
5. Submit a pull request.

## Disclaimer

AI-generated resume feedback is intended to provide guidance and suggestions. ATS scores are estimates and do not guarantee how a specific employer's Applicant Tracking System will evaluate a resume.

## Author

**Varshith Jureddi**

[GitHub](https://github.com/varshith-jureddi)

---

<p align="center">
  <strong>AI Resume Analyzer</strong><br/>
  Build a stronger resume. Make your next opportunity count.
</p>