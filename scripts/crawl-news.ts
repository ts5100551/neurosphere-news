import axios from 'axios';
import * as cheerio from 'cheerio';
import { NewsArticle, NewsCategory } from '../types/news';
import { NEWS_SOURCES } from '../lib/news-sources';
import { addNews } from '../lib/storage';

// Sample news data generator for demo purposes
function generateSampleNews(): NewsArticle[] {
  const sampleArticles: NewsArticle[] = [
    {
      id: 'news-1',
      title: 'OpenAI Announces GPT-5: A Leap Forward in Language Understanding',
      summary: 'OpenAI unveils GPT-5, featuring enhanced reasoning capabilities and multimodal processing that surpasses previous models.',
      url: 'https://openai.com/blog/gpt-5-announcement',
      source: 'OpenAI Blog',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
      category: 'llm' as NewsCategory,
      tags: ['GPT-5', 'OpenAI', 'LLM', 'breakthrough'],
      aiRelevance: 98,
    },
    {
      id: 'news-2',
      title: 'Google DeepMind Solves Complex Protein Folding Problems',
      summary: 'AlphaFold 3 achieves unprecedented accuracy in predicting protein structures, opening new doors for drug discovery.',
      url: 'https://deepmind.google/discover/blog/alphafold-3',
      source: 'Google AI Blog',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800',
      category: 'ml-research' as NewsCategory,
      tags: ['AlphaFold', 'DeepMind', 'protein folding', 'research'],
      aiRelevance: 95,
    },
    {
      id: 'news-3',
      title: 'Tesla Unveils Optimus Gen 2: Advanced Humanoid Robot for Manufacturing',
      summary: 'Tesla\'s latest humanoid robot demonstrates improved dexterity and autonomous decision-making in factory environments.',
      url: 'https://www.tesla.com/optimus',
      source: 'Tesla',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
      category: 'robotics' as NewsCategory,
      tags: ['Tesla', 'Optimus', 'robotics', 'automation'],
      aiRelevance: 92,
    },
    {
      id: 'news-4',
      title: 'EU Passes Comprehensive AI Regulation Act',
      summary: 'European Union implements strict guidelines for AI development, focusing on transparency and ethical considerations.',
      url: 'https://ec.europa.eu/ai-act',
      source: 'EU Commission',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800',
      category: 'policy' as NewsCategory,
      tags: ['EU', 'regulation', 'policy', 'ethics'],
      aiRelevance: 88,
    },
    {
      id: 'news-5',
      title: 'Anthropic Releases Claude 3.5 Sonnet with Enhanced Coding Abilities',
      summary: 'Claude 3.5 Sonnet shows significant improvements in code generation and software development tasks.',
      url: 'https://www.anthropic.com/claude-3-5-sonnet',
      source: 'Anthropic',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800',
      category: 'llm' as NewsCategory,
      tags: ['Claude', 'Anthropic', 'coding', 'LLM'],
      aiRelevance: 96,
    },
    {
      id: 'news-6',
      title: 'Meta Open-Sources Llama 3: Democratizing AI Development',
      summary: 'Meta releases Llama 3, a powerful open-source language model competing with proprietary alternatives.',
      url: 'https://ai.meta.com/llama',
      source: 'Meta AI',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1639322537228-f710d846310a?w=800',
      category: 'llm' as NewsCategory,
      tags: ['Llama', 'Meta', 'open-source', 'LLM'],
      aiRelevance: 94,
    },
    {
      id: 'news-7',
      title: 'Computer Vision Breakthrough: Real-Time 3D Scene Understanding',
      summary: 'Researchers develop new architecture for instant 3D reconstruction from single images with unprecedented accuracy.',
      url: 'https://arxiv.org/abs/2024.example',
      source: 'arXiv',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800',
      category: 'computer-vision' as NewsCategory,
      tags: ['3D', 'computer vision', 'research', 'breakthrough'],
      aiRelevance: 90,
    },
    {
      id: 'news-8',
      title: 'Y Combinator\'s Top AI Startups of 2024',
      summary: 'A look at the most promising AI startups from Y Combinator\'s latest batch, focusing on healthcare and education.',
      url: 'https://www.ycombinator.com/blog/top-ai-2024',
      source: 'Y Combinator',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800',
      category: 'startup' as NewsCategory,
      tags: ['startups', 'YC', 'healthcare', 'education'],
      aiRelevance: 85,
    },
    {
      id: 'news-9',
      title: 'Microsoft Integrates Advanced AI into Azure Cloud Services',
      summary: 'Azure announces new AI-powered features including automated code review and intelligent resource optimization.',
      url: 'https://azure.microsoft.com/blog/ai-services',
      source: 'Microsoft Azure',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800',
      category: 'industry' as NewsCategory,
      tags: ['Microsoft', 'Azure', 'cloud', 'enterprise'],
      aiRelevance: 87,
    },
    {
      id: 'news-10',
      title: 'Stanford Study: AI Bias in Healthcare Algorithms',
      summary: 'Research reveals concerning biases in medical AI systems and proposes frameworks for ethical development.',
      url: 'https://stanford.edu/ai-bias-study',
      source: 'Stanford University',
      publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 60).toISOString(),
      imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800',
      category: 'ethics' as NewsCategory,
      tags: ['ethics', 'bias', 'healthcare', 'research'],
      aiRelevance: 91,
    },
  ];

  return sampleArticles;
}

async function crawlNews() {
  console.log('🚀 Starting AI news crawler...\n');

  try {
    // For demo purposes, use sample data
    const articles = generateSampleNews();

    console.log(`✅ Generated ${articles.length} sample articles`);

    // Save to storage
    await addNews(articles);

    console.log(`\n✨ Successfully saved news articles to database`);
    console.log(`📊 Total articles: ${articles.length}`);
    console.log('\nLatest articles:');
    articles.slice(0, 3).forEach((article, i) => {
      console.log(`  ${i + 1}. ${article.title}`);
      console.log(`     Source: ${article.source} | Category: ${article.category}`);
    });
  } catch (error) {
    console.error('❌ Error crawling news:', error);
    throw error;
  }
}

// Run the crawler
crawlNews();
