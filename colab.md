# Autonomous Multi-Agent AI Development Pipeline

Codelab Version: 2.0 (Antigravity Architecture)

## 1. Overview & Setup

This codelab guides you through planning, building, and deploying a web application using an autonomous multi-agent pipeline inside Google Antigravity 2.0. By structuring distinct agent personas and explicit skill execution loops, you will transition a foundational concept from Google AI Studio into a production-ready application.

### Workspace Prerequisites

- Google Antigravity 2.0 Desktop Application installed.
- An active Google Cloud Project with the Cloud Run Admin API enabled.
- A local workspace folder initialized as an Antigravity Project.

## 2. Phase 1: Prototyping the NPC Engine in Google AI Studio

To make Phase 1 completely concrete for your Net Price Calculator (NPC) Aggregator web app, we need to design a reliable way to fetch and parse college data.

Because official Net Price Calculators are legally mandated individual web forms with diverse backend logic, the most reliable strategy for a Proof of Concept (POC) in Google AI Studio is to build a high-performing semantic search prompt. This prompt will leverage Gemini's extensive knowledge base to accurately parse your custom CSV school list and generate a structured JSON payload containing the exact data points you need for your result view (Address, NPC URL, Tuition, Dorms, Books, and Total Cost).

Here is the step-by-step procedure for Phase 1 inside Google AI Studio.

### Step 1.1: System Prompt Blueprint

In Google AI Studio, switch the panel model to Gemini 1.5 Pro (to ensure the best reasoning and compliance with schema data structures) and set up the following System Instructions:

System Instructions:

You are a specialized Higher Education Financial Data Engine. Your role is to look at a user-provided list of colleges and output a highly accurate, structured data payload estimating the costs and locating official resources for each institution.

For each university provided, you must locate or calculate the following fields based on current academic year estimates:

1. college_name: Official name of the institution.
2. address: Complete physical campus address.
3. homepage_url: Main university website.
4. npc_url: Direct URL to the institution's official Net Price Calculator landing page.
5. tuition_fees: Estimated annual undergraduate in-state/out-of-state tuition.
6. housing_meals: Estimated annual on-campus room and board.
7. books_supplies: Estimated annual textbook and supply costs.
8. total_npc_estimate: Cumulative baseline sticker/net cost before individual financial aid adjustments.

Output Constraints:

Return only a valid JSON array of objects matching this exact schema. Do not wrap the response in markdown code blocks or add introductory/concluding conversational text.

### Step 1.2: Enforcing Structured Output (JSON Mode)

To ensure the output seamlessly feeds into your web application frontend down the line, configure the AI Studio environment parameters:

1. Locate the Configuration panel on the right-hand side of the Google AI Studio interface.
2. Slide the Temperature down to 0.1. (Keeping it close to 0 minimizes data hallucinations and ensures deterministic cost mappings).
3. Find the Output Code / Format setting and change it from Plain Text to JSON Object.

### Step 1.3: Creating Your Prompt Execution Vector

Once the system prompt and configuration are locked down, test the engine using the data fields derived from your wish list.

Paste the following text format directly into the User Input prompt box to see how the engine processes your targeted schools:

Process the following list of universities and generate the required JSON schema mapping out their respective financial components:

1. University of Texas at Austin
2. Rice University
3. University of Chicago
4. Brown University

Ensure all URL strings are live, valid target links, and break down the costs cleanly so the user can see separate figures for tuition, housing/meals, and books.

### Step 1.4: Evaluating and Exporting the POC Output

When you press Run, Gemini will generate a clean, predictable array that looks like this:

[
  {
    "college_name": "Rice University",
    "address": "6100 Main St, Houston, TX 77005",
    "homepage_url": "https://www.rice.edu",
    "npc_url": "https://financialaid.rice.edu/net-price-calculator",
    "tuition_fees": 62874,
    "housing_meals": 16150,
    "books_supplies": 1400,
    "total_npc_estimate": 80424
  }
]

#### Why This Solidifies Phase 1:

- UI-Ready Mocking: You can save this generated JSON file locally. This gives your Antigravity Engineer agent a concrete file structure to use when coding the HTML/CSS tables and results view components.
- API Validation: Once this layout behaves correctly in AI Studio, you can click the "Get Code" button in the top right corner of the studio to export the API call into Python, ready to hook up to your backend in the Antigravity application workspace!

## 3. Phase 2: Orchestrating Agents in Antigravity 2.0

Initialize your multi-agent architecture by creating a structured project directory inside your local workspace. Antigravity reads this configuration folder to dynamically spawn and constrain specialized roles.

### Directory Configuration Matrix

my-autonomous-app/
├── .agents/
│   ├── agents.md
│   ├── workflows/
│   │   └── startcycle.md
│   └── skills/
│       ├── write_specs.md
│       ├── generate_code.md
│       ├── audit_code.md
│       └── deploy_cloud_run.md

### Step 2.1: Defining Roles (.agents/agents.md)

Create the file .agents/agents.md to register the explicit team layout, boundaries, and communication structures:

# AI Developer Team Configuration

## Role: Product Manager (PM)
- Identity: Specialized in requirement validation, architectural scoping, and technical documentation.
- Responsibilities: Evaluates raw user inputs, coordinates changes, and outputs verified specifications.
- Rules: Must halt execution and request explicit human approval before concluding context.

## Role: Full-Stack Engineer
- Identity: Expert in concrete code generation, directory organization, and framework integration.
- Responsibilities: Consumes finalized documentation and builds modular, runnable application components.
- Rules: Restrict code production precisely to the frameworks designated by the PM spec.

## Role: QA Engineer
- Identity: Security, validation, and performance tuning specialist.
- Responsibilities: Audits generated source files, catches logic flaws, and corrects execution bugs.

## Role: DevOps Master
- Identity: Continuous integration and cloud deployment engineer.
- Responsibilities: Compiles dependencies, builds deployment scripts, and serves code to cloud runtimes.

## 4. Phase 3: Coding the Skills & Human-in-the-Loop Workflows

To enforce structured execution, map distinct markdown skill sets to your agent directory. This keeps agent operations compartmentalized and safe.

### Step 3.1: The Orchestration Workflow (.agents/workflows/startcycle.md)

This file defines the overarching state machine that transitions execution from one persona to another when custom slash commands are run.

# Start Autonomous Cycle
When the user invokes `/startcycle <idea>`, initiate the development lifecycle sequentially using `.agents/agents.md`.

### Execution Sequence
1. Act as the Product Manager: Run `write_specs.md` utilizing the raw `<idea>`.
   (Loop this step. Wait for explicit human confirmation. If the user edits the specification file or adds chat comments, re-read and revise. Loop until the user types "Approved".)
2. Shift Context to Full-Stack Engineer: Execute the `generate_code.md` skill using the approved specification document.
3. Shift Context to QA Engineer: Run the `audit_code.md` skill to analyze files, fix bugs, and refine code layout.
4. Shift Context to DevOps Master: Execute the `deploy_cloud_run.md` skill to containerize and deploy the verified application.

### Step 3.2: The Engineering Skill (.agents/skills/generate_code.md)

# Skill: Generate Code

## Objective
Write physical source code based entirely on the approved specification document.

## Rules of Engagement
- Dynamic Coding: Inspect `production_artifacts/Technical_Specification.md` to determine the exact tech stack.
- Directory Management: Scaffold and output all application code directly into the `app_build/` folder directory.

## 5. Phase 4: Autonomous Deployment

The final phase leverages cloud access configurations inside Antigravity to deploy your validated codebase directly to live infrastructure.

### Step 4.1: The Deployment Playbook (.agents/skills/deploy_cloud_run.md)

Create the automation script that the DevOps Master role executes to deploy the built artifact:

# Skill: Deploy Cloud Run

## Objective
Containerize the verified code in `app_build/` and push it live.

## Instructions
1. Verify the presence of a target `Dockerfile` inside `app_build/`.
2. Open a local shell context and execute:
   `gcloud run deploy my-autonomous-app --source ./app_build --region us-central1 --allow-unauthenticated`
3. Extract the target Service URL from the command execution stream and print it cleanly to the user chat.

## 6. Executing Your Pipeline

To run your newly built autonomous system within the Antigravity desktop interface, follow these core steps:

1. Open the Antigravity 2.0 app and import your root workspace folder as a Project.
2. In the active chat interface, initialize your custom workflow pipeline command:
   /startcycle Build a golf swing analysis web application with a Python Flask backend and a responsive frontend.
3. Collaborate with the PM agent inside the text editor. Add localized comments directly to the document if changes are required.
4. Once the specification matches your technical goals, type Approved in the main chat bar to break the loop and launch autonomous code construction.

