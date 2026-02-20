import axios from 'axios';
import { loadConfig } from './config.js';

export async function suggestSearch(query, options = {}) {
  const config = loadConfig();

  if (!config.apiKey) {
    throw new Error('API key not configured. Run: microsoft-autosuggest configure');
  }

  const url = `${config.baseUrl}/Suggestions`;

  try {
    const response = await axios.get(url, {
      params: {
        q: query,
        mkt: options.market || config.market,
        safeSearch: options.safeSearch || 'Moderate'
      },
      headers: {
        'Ocp-Apim-Subscription-Key': config.apiKey
      }
    });

    return response.data;
  } catch (error) {
    if (error.response) {
      throw new Error(`API Error (${error.response.status}): ${error.response.data.message || error.response.statusText}`);
    }
    throw error;
  }
}
