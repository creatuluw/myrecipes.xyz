# OpenMemory Knowledge Graph Export Tool

A custom opencode tool that exports your OpenMemory knowledge graph to timestamped JSON and Mermaid diagram files.

## What This Tool Does

This tool queries your OpenMemory integration and generates:

1. **JSON Knowledge Graph**: Structured data with nodes (memories) and edges (associations)
2. **Mermaid Diagram**: Visual representation of your knowledge graph with color-coded sectors
3. **Timestamped Folders**: Each export is saved in a folder like `kg-2025-01-13T12-30-45`

## Installation

The tool is already installed in `.opencode/tool/knowledge-graph.ts`.

No additional setup needed if you have `@opencode-ai/plugin` installed (already in your project).

## Usage

### Basic Usage

Simply ask opencode to export your knowledge graph:

```
Export my knowledge graph
```

Or with more specific parameters:

```
Export knowledge graph for user "default" with limit 50 memories
```

### Available Parameters

- **user_id** (optional): User ID to query memories for. Default: `"default"`
- **query** (optional): Filter memories by search query. Default: retrieves all recent memories
- **limit** (optional): Maximum number of memories. Default: 100
- **outputDir** (optional): Output directory path. Default: `"./knowledge-graphs"`

### Example Prompts

1. **Export all recent memories:**
   ```
   Export my knowledge graph
   ```

2. **Export with custom limit:**
   ```
   Export knowledge graph with limit 200
   ```

3. **Export filtered memories:**
   ```
   Export knowledge graph with query "project setup" and limit 20
   ```

4. **Export to custom directory:**
   ```
   Export knowledge graph to "./my-graphs"
   ```

5. **Export for specific user:**
   ```
   Export knowledge graph for user "john_doe"
   ```

## Output Structure

```
knowledge-graphs/
└── kg-2025-01-13T12-30-45/
    ├── knowledge-graph.json    # Structured graph data
    └── knowledge-graph.mmd     # Mermaid diagram
```

## Output Formats

### JSON Format

The JSON file contains:

```json
{
  "metadata": {
    "generatedAt": "2025-01-13T12:30:45",
    "totalMemories": 50,
    "sectors": {
      "semantic": 20,
      "episodic": 15,
      "procedural": 10,
      "emotional": 3,
      "reflective": 2
    }
  },
  "nodes": [
    {
      "id": "mem_abc123",
      "content": "User prefers dark mode",
      "sector": "semantic",
      "salience": 0.89,
      "tags": ["preference"],
      "timestamp": "2025-01-13T10:00:00Z",
      "associations": ["mem_def456"]
    }
  ],
  "edges": [
    {
      "from": "mem_abc123",
      "to": "mem_def456",
      "type": "associated"
    }
  ]
}
```

### Mermaid Diagram

The Mermaid file is a visual diagram with:

- **Color-coded sectors:**
  - 🔴 Episodic (red): Events and experiences
  - 🟢 Semantic (teal): Facts and knowledge
  - 🔵 Procedural (blue): How-to instructions
  - 🟠 Emotional (orange): Feelings and preferences
  - 🟣 Reflective (mint): Insights and patterns

- **Nodes**: Each memory as a labeled box
- **Edges**: Arrows showing associations between memories

### Viewing Mermaid Diagrams

You can view Mermaid diagrams in:

1. **GitHub/GitLab**: Simply upload the `.mmd` file to a repository
2. **Online editors:**
   - [Mermaid Live Editor](https://mermaid.live/)
   - [Mermaid Chart](https://www.mermaidchart.com/)
3. **VS Code**: Install the "Markdown Preview Mermaid Support" extension
4. **Documentation tools**: Most support Mermaid (Docusaurus, MkDocs, etc.)

## Memory Sectors

The tool categorizes memories into 5 sectors:

- **Episodic (E)**: Specific events, conversations, experiences
- **Semantic (S)**: General knowledge, facts, definitions
- **Procedural (P)**: How-to instructions, workflows, processes
- **Emotional (M)**: Feelings, preferences, emotional states
- **Reflective (R)**: Insights, patterns, learnings

## Understanding the Output

### Nodes

Each node represents a memory with:
- **id**: Unique memory identifier
- **content**: The memory text
- **sector**: One of 5 memory sectors
- **salience**: Importance score (0-1)
- **tags**: Category labels
- **timestamp**: When memory was last accessed
- **associations**: IDs of related memories

### Edges

Edges represent relationships between memories:
- **from**: Source memory ID
- **to**: Target memory ID
- **type**: Relationship type (currently: "associated")

## Troubleshooting

### "OpenMemory API error"

- Check your OpenMemory MCP server is running
- Verify the MCP URL: `https://openmemory-production-f483.up.railway.app/memory/query`

### No memories exported

- Ensure you have memories stored in OpenMemory
- Try a broader query or remove the query parameter
- Check the user_id matches your stored memories

### Mermaid diagram looks messy

- Reduce the limit parameter to get fewer nodes
- Use the query parameter to filter to specific topics
- Open in Mermaid Live Editor for interactive viewing

## Advanced Usage

### Filtering by Time

You can filter memories by adding time-based queries:

```
Export knowledge graph with query "memories from last week" and limit 50
```

### Combining with Other Tools

Use the JSON output with other opencode tools:

1. First export: `Export my knowledge graph`
2. Then analyze: `Read the knowledge graph JSON and summarize main themes`

### Version Control

Track knowledge graph evolution:

```
Export knowledge graph to "./kg-history"
```

This creates timestamped snapshots you can compare over time.

## Technical Details

- **Tool Location**: `.opencode/tool/knowledge-graph.ts`
- **TypeScript-based**: Uses `@opencode-ai/plugin` tool() helper
- **API**: Queries OpenMemory backend via HTTP POST
- **File System**: Uses Bun's file operations
- **Format**: JSON (structured) + Mermaid (visual)

## License

Part of your project. Uses OpenMemory and Mermaid under their respective licenses.
