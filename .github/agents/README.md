# Custom GitHub Copilot Agents

This directory contains custom agent profiles for GitHub Copilot, optimized for the Village Idle game project.

## Available Agents

### 🏗️ architect
**Purpose**: System design, architecture patterns, and technical decision-making
**Tools**: read, search, edit
**Use when**: Designing system architecture, making technology decisions, planning scalability

### 🔧 backend  
**Purpose**: Firebase integration, API design, and server-side logic
**Tools**: read, search, edit, shell
**Use when**: Implementing Firebase features, designing data models, handling authentication

### 🎨 frontend
**Purpose**: React components, PixiJS rendering, UI/UX, and performance optimization
**Tools**: read, search, edit
**Use when**: Building UI components, implementing game rendering, optimizing performance

### 👁️ reviewer
**Purpose**: Code review, quality assurance, and bug detection
**Tools**: read, search
**Use when**: Reviewing pull requests, checking for project-specific issues, ensuring code quality

### 🧪 tester
**Purpose**: Testing strategy, test implementation, and quality assurance
**Tools**: read, search, edit, shell
**Use when**: Writing tests, identifying edge cases, implementing test coverage

## Agent Configuration Format

Each agent file follows the official GitHub Copilot custom agent format:

```markdown
---
name: agent-name
description: Brief description of agent's purpose
tools: ["tool1", "tool2"]
---

Agent instructions and expertise details...
```

### YAML Frontmatter Properties

- **name** (optional): Unique identifier for the agent. Defaults to filename if not specified.
- **description** (required): Brief description of the agent's capabilities.
- **tools** (optional): Array of tool names the agent can use. If omitted, all tools are available.
- **target** (optional): Environment where agent works (`vscode` or `github-copilot`). Omitted = both.

### Available Tool Aliases

- **shell**: Execute commands in bash/powershell
- **read**: Read file contents
- **edit**: Edit/write files
- **search**: Search for files or text (grep, glob)
- **custom-agent**: Invoke another custom agent
- **web**: Fetch web content (not applicable for coding agent)

## Project-Specific Context

All agents are tailored to the Village Idle game project with:

- Knowledge of the tech stack (React, PixiJS, Zustand, Firebase)
- Understanding of the real-time scheduling system (35h/week, Mon-Fri only)
- Awareness of documented issues in `code-review/`
- Familiarity with current sprint priorities in `action-plan/`
- References to project documentation in `docs/`

## Usage

### On GitHub.com
1. Navigate to the agents tab at https://github.com/copilot/agents
2. Select your custom agent from the dropdown menu
3. Describe your task in the prompt

### In VS Code
1. Open GitHub Copilot Chat
2. Click the agents dropdown at the bottom
3. Select the appropriate custom agent
4. Describe your task

### In the CLI
```bash
# Use a specific agent
gh copilot --agent architect "Design data model for offline production"
```

## Optimization Details

These agent files were optimized on November 21, 2025 to comply with the official GitHub Copilot custom agents documentation:

**Changes Made**:
1. ✅ Added proper YAML frontmatter with `---` delimiters
2. ✅ Included required `description` field
3. ✅ Added `name` and `tools` properties
4. ✅ Condensed verbose content to focused, actionable instructions
5. ✅ Removed markdown code block wrappers (````markdown)
6. ✅ Tailored content specifically to Village Idle project context
7. ✅ Referenced project-specific files and known issues

**Previous Format Issues**:
- ❌ Wrapped in triple backticks (````markdown ... ````)
- ❌ No YAML frontmatter
- ❌ Overly verbose, generic content
- ❌ Missing required `description` field
- ❌ Not project-specific

## References

- [Official Documentation: Creating Custom Agents](https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-custom-agents)
- [Custom Agents Configuration Reference](https://docs.github.com/en/copilot/reference/custom-agents-configuration)
- [VS Code Custom Agents](https://code.visualstudio.com/docs/copilot/customization/custom-agents)

## Maintenance

When updating agents:
1. Ensure YAML frontmatter is valid
2. Keep `description` concise (one line)
3. Only specify `tools` if restricting access
4. Update project-specific references as the codebase evolves
5. Test agents in both GitHub.com and VS Code environments

---

**Last Updated**: November 21, 2025  
**Optimized By**: AI Agent following official GitHub Copilot documentation
