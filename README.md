# StationSense Pro 🚆

> **India's Premier AI-Powered Railway Intelligence Ecosystem**

StationSense Pro is an enterprise-grade platform providing real-time intelligence, accessibility mapping, and multilingual AI assistance for 8,500+ Indian railway stations.

## 🚀 Key Features
- **Sense AI Assistant**: Multilingual voice-enabled AI concierge for travelers.
- **DeepSeek-V4 Integration**: High-performance local inference backend.
- **Accessibility Mapping**: Comprehensive data for wheelchair and special-needs travelers.
- **Visual Intelligence**: Real-time imagery and station mapping.
- **Multilingual Support**: Support for 11+ Indian languages.

## 🛠️ Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **State Management**: Zustand
- **Database**: Prisma + PostgreSQL
- **Cache**: Redis
- **AI**: LangChain + DeepSeek-V4 (via DS4 engine)

## 📦 Getting Started

### Prerequisites
- Node.js 20+
- Mac with Metal support (for DS4 local inference)

### Installation
```bash
npm install
```

### Environment Setup
```bash
cp .env.example .env.local
```

### Development
```bash
npm run dev
```

## 🏗️ Architecture
```text
src/
├── app/          # Next.js App Router
├── components/   # UI Components
├── hooks/        # Custom React Hooks
├── lib/          # Core Utilities & SDKs
├── services/     # API Service Layer
├── types/        # TypeScript Definitions
├── data/         # Static Datasets
└── middleware/   # Request Interceptors
```

## 🧪 CI/CD & Quality
The repository is protected by automated GitHub Actions:
- **Build Validation**: Ensures production-ready bundles.
- **Type Safety**: Continuous TypeScript auditing.
- **Linting**: ESLint strict mode.
- **Image Audit**: Automated detection of broken station images.
- **API Health**: Real-time endpoint validation.

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
