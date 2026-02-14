// AI Feature - Server-side only
// API key is never exposed to client

export { generateExcerpt, generateSEO } from './actions/ai.actions'
export { aiService, type GenerateExcerptResult, type GenerateSEOResult } from './services/ai.service'