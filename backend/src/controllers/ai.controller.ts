import { Request, Response } from 'express';
import Note from '../models/Note';
import Quiz from '../models/Quiz';
import Progress from '../models/Progress';
import multer from 'multer';
import pdfParse from 'pdf-parse';

export const upload = multer({ dest: 'uploads/' });

export const generateNotes = async (req: any, res: Response): Promise<void> => {
  try {
    let text = req.body.text || '';
    if (req.file) {
      // If a PDF is uploaded, parse it
      const fs = require('fs');
      const dataBuffer = fs.readFileSync(req.file.path);
      const data = await pdfParse(dataBuffer);
      text = data.text;
    }

    if (!text) {
      res.status(400).json({ message: 'No text or file provided' });
      return;
    }

    // Mocking AI Summary generation
    const summary = `Generated summary for the provided content: \n${text.substring(0, 200)}...`;
    const topics = ['Topic 1', 'Topic 2'];

    const newNote = new Note({
      userId: req.user.id,
      title: req.body.title || 'Untitled Note',
      originalText: text,
      summary,
      topics
    });

    await newNote.save();
    res.status(201).json(newNote);
  } catch (error) {
    res.status(500).json({ message: 'Server error during note generation' });
  }
};

export const generateQuiz = async (req: any, res: Response): Promise<void> => {
  try {
    const { topic, difficulty, text } = req.body;
    
    // Mocking AI Quiz generation
    const questions = [
      {
        question: `What is a key concept of ${topic}?`,
        options: ['Option A', 'Option B', 'Option C', 'Option D'],
        correctAnswer: 0,
        explanation: 'Option A is the correct answer because...'
      },
      {
        question: `How does it work?`,
        options: ['Method X', 'Method Y', 'Method Z', 'Method W'],
        correctAnswer: 1,
        explanation: 'Method Y is widely used.'
      }
    ];

    const newQuiz = new Quiz({
      userId: req.user.id,
      title: `${topic} Quiz - ${difficulty}`,
      topic,
      difficulty,
      questions
    });

    await newQuiz.save();
    res.status(201).json(newQuiz);
  } catch (error) {
    res.status(500).json({ message: 'Server error during quiz generation' });
  }
};

export const chatWithAI = async (req: any, res: Response): Promise<void> => {
  try {
    const { message } = req.body;
    // Mocking RAG-based AI response
    const reply = `I am your AI tutor. Based on the material, here is the answer to "${message}": \n\nThis is a mocked response to simulate the vector database search and LLM completion.`;
    
    res.json({ reply });
  } catch (error) {
    res.status(500).json({ message: 'Server error during chat' });
  }
};
