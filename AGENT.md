# Microsoft AutoSuggest CLI - AI Agent Guide

## Purpose
This CLI provides access to Microsoft Cognitive Services AutoSuggest API for intelligent search suggestions and autocomplete.

## Installation
```bash
npm install -g @ktmcp-cli/microsoft
```

## Configuration
```bash
microsoft-autosuggest configure --api-key YOUR_API_KEY --market en-US
```

## Common Commands

### Get Search Suggestions
```bash
microsoft-autosuggest suggest "query text"
microsoft-autosuggest suggest "query text" --json
microsoft-autosuggest suggest "query text" --market en-GB
```

### View Configuration
```bash
microsoft-autosuggest config:show
```

## Output Formats
- Default: Human-readable formatted suggestions
- `--json`: Raw JSON response from API

## Exit Codes
- 0: Success
- 1: Error (missing config, API error, network error)

## Common Use Cases
1. **Autocomplete UIs** - Get suggestions for search bars
2. **Query Expansion** - Generate related search terms
3. **Content Discovery** - Find trending or popular search phrases
4. **Multi-language Support** - Get suggestions in different markets/languages

## Error Handling
The CLI provides clear error messages for:
- Missing API key
- Invalid market codes
- Network errors
- API rate limits

## Best Practices
- Use `--json` for programmatic access
- Configure market based on target audience
- Use safe search filters for public-facing applications
- Cache suggestions to reduce API calls
