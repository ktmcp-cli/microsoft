![Banner](banner.svg)

> "Six months ago, everyone was talking about MCPs. And I was like, screw MCPs. Every MCP would be better as a CLI."
>
> — [Peter Steinberger](https://twitter.com/steipete), Founder of OpenClaw
> [Watch on YouTube (~2:39:00)](https://www.youtube.com/@lexfridman) | [Lex Fridman Podcast #491](https://lexfridman.com/peter-steinberger/)

# Microsoft AutoSuggest CLI

Command-line interface for Microsoft Cognitive Services AutoSuggest API. Get intelligent search suggestions and autocomplete recommendations directly from your terminal.

> **⚠️ Unofficial CLI** - This tool is not officially sponsored, endorsed, or maintained by Microsoft. It is an independent project built on the public Microsoft Cognitive Services API. Official site: https://www.microsoft.com/cognitive-services | API docs: https://docs.microsoft.com/azure/cognitive-services/bing-autosuggest/

## Features

- 🔍 **Search Suggestions** - Get intelligent autocomplete suggestions for search queries
- 🌍 **Multi-Market** - Support for different markets and languages
- 🛡️ **Safe Search** - Built-in safe search filtering
- 📊 **JSON Output** - Machine-readable output for scripting and automation
- ⚙️ **Easy Configuration** - Simple credential management

## Installation

```bash
npm install -g @ktmcp-cli/microsoft
```

## Configuration

```bash
# Set your API key
microsoft-autosuggest configure --api-key YOUR_API_KEY

# Optional: Configure market
microsoft-autosuggest configure --market en-US

# View current config
microsoft-autosuggest config:show
```

Configuration is stored in `~/.ktmcp/microsoft.json`

## Usage

### Get Search Suggestions

```bash
# Basic suggestion
microsoft-autosuggest suggest "weather in"

# With specific market
microsoft-autosuggest suggest "restaurants near" --market fr-FR

# JSON output for scripting
microsoft-autosuggest suggest "hotels" --json

# With safe search filter
microsoft-autosuggest suggest "news" --safe-search Strict
```

### Markets

Supported market codes include:
- `en-US` - United States (English)
- `en-GB` - United Kingdom (English)
- `fr-FR` - France (French)
- `de-DE` - Germany (German)
- `es-ES` - Spain (Spanish)
- `it-IT` - Italy (Italian)
- `ja-JP` - Japan (Japanese)
- And many more...

## Examples

### Basic Autocomplete
```bash
$ microsoft-autosuggest suggest "weather in new"

Search Suggestions:
  • weather in new york
  • weather in new jersey
  • weather in new orleans
  • weather in new delhi
  • weather in newcastle
```

### JSON Output for Parsing
```bash
$ microsoft-autosuggest suggest "restaurants" --json | jq '.suggestionGroups[0].searchSuggestions[0].displayText'
"restaurants near me"
```

### Batch Processing
```bash
# Process multiple queries
for query in "hotels" "flights" "car rental"; do
  microsoft-autosuggest suggest "$query" --json >> suggestions.json
done
```

## Support This Project

If you find this CLI useful, we'd appreciate support across Reddit, Twitter, Hacker News, or Moltbook. Please be mindful - these are real community accounts. Contributors who can demonstrate their support helped advance KTMCP will have their PRs and feature requests prioritized.

## API Documentation

- [AutoSuggest API](https://docs.microsoft.com/azure/cognitive-services/bing-autosuggest/)
- [API Reference](https://docs.microsoft.com/rest/api/cognitiveservices-bingsearch/bing-autosuggest-api-v7-reference)
- [Market Codes](https://docs.microsoft.com/azure/cognitive-services/bing-web-search/supported-countries-markets)

## Authentication

Get your API key from [Azure Cognitive Services](https://azure.microsoft.com/services/cognitive-services/).

## License

MIT

---

Built with Commander.js • Powered by Microsoft Cognitive Services


---

## Support KTMCP

If you find this CLI useful, we'd greatly appreciate your support! Share your experience on:
- Reddit
- Twitter/X
- Hacker News

**Incentive:** Users who can demonstrate that their support/advocacy helped advance KTMCP will have their feature requests and issues prioritized.

Just be mindful - these are real accounts and real communities. Authentic mentions and genuine recommendations go a long way!

