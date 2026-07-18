# Scholar Relay

An AI-powered research assistant built using **NitroStack MCP** and **LangGraph** that simplifies academic research by helping students discover research papers, generate summaries, build bibliographies, and continue their research seamlessly across multiple devices.

---

## 🚀 Features

- 🔍 Discover relevant research papers based on a topic
- 📄 AI-generated paper summaries
- 📚 Automatic bibliography generation
- 📱 Cross-device session continuation using QR codes
- 📝 Citation verification and unsupported claim detection
- 🎓 Supports multiple citation styles (APA, IEEE, MLA)
- 🤖 Agentic AI workflow powered by LangGraph
- ⚡ Built on NitroStack MCP with Tools, Resources, and Prompts

---

## 🏗 Tech Stack

- NitroStack MCP
- LangGraph
- TypeScript
- React
- Tailwind CSS
- Node.js
- Zod
- OpenAI API

---

## 🧠 MCP Components

### Tools
- `discover_papers`
- `summarize_paper`
- `check_citations`
- `generate_handoff_token`
- `notify_readiness_report`

### Resources
- `bibliography://{token}`
- `catalog://papers`
- `policy://citation-style`

### Prompts
- Research Assistant
- Citation Style Formatter
- Report Generator

---

## 📋 Project Workflow

1. Student enters a research topic.
2. AI discovers relevant papers.
3. Papers are summarized.
4. A bibliography is automatically created.
5. The bibliography is stored as an MCP Resource.
6. A QR code is generated for session handoff.
7. Research continues seamlessly on another device.
8. Draft paragraphs are checked for unsupported claims.
9. Missing citations are suggested.
10. A final research readiness report is generated.

---

## 📂 Project Structure

```
scholar-relay/
│
├── frontend/
├── mcp-server/
├── langgraph/
├── shared/
├── database/
└── README.md
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/adhithyan05/scholar-relay.git
```

Go to the project folder

```bash
cd scholar-relay
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

---

## 🎯 Use Cases

- University Libraries
- Research Institutions
- Students
- Faculty Members
- Literature Reviews
- Thesis and Dissertation Writing

---

## 🌍 Future Enhancements

- Integration with arXiv and Semantic Scholar
- Real-time collaboration
- AI-powered plagiarism prevention
- Personalized research recommendations
- Cloud synchronization

---

## 👥 Team

- Adhithyan S
- Adithyan
- Devadath Krishna
- *(Add any additional team members if applicable)*

---

## 📜 License

This project was developed as part of the **NitroStack MCP Hackathon 2026** under the **Education & Research** track.

---

## 🙏 Acknowledgements

- NitroStack
- LangGraph
- OpenAI
- Amrita Vishwa Vidyapeetham
