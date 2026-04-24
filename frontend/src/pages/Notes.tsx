import { useState } from 'react';
import { Upload, FileText, Sparkles } from 'lucide-react';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const Notes = () => {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState<any[]>([]); // would fetch from backend in real app
  const token = useAuthStore((state) => state.token);

  const handleGenerate = async () => {
    if (!file && !text) return;
    setLoading(true);
    try {
      const formData = new FormData();
      if (file) formData.append('file', file);
      if (text) formData.append('text', text);
      formData.append('title', file ? file.name : 'Generated Note');

      const res = await axios.post('http://localhost:5000/api/ai/generate-notes', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        }
      });
      setNotes([res.data, ...notes]);
      setFile(null);
      setText('');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Notes Generator</h1>
          <p className="text-foreground/60 mt-1">Upload a PDF or paste text to generate smart summaries</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Create New Note</h2>
            
            <div className="space-y-4">
              <div 
                className="border-2 border-dashed border-border rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all"
                onClick={() => document.getElementById('file-upload')?.click()}
              >
                <input 
                  type="file" 
                  id="file-upload" 
                  className="hidden" 
                  accept=".pdf,.txt"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3">
                  <Upload size={24} />
                </div>
                <p className="font-medium">{file ? file.name : 'Upload PDF / Text'}</p>
                <p className="text-xs text-foreground/50 mt-1">or drag and drop here</p>
              </div>

              <div className="flex items-center gap-4 text-foreground/40 text-sm">
                <div className="flex-1 h-px bg-border"></div>
                <span>OR PASTE TEXT</span>
                <div className="flex-1 h-px bg-border"></div>
              </div>

              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your lecture transcript or text here..."
                className="w-full h-32 bg-secondary border border-border rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              />

              <button
                onClick={handleGenerate}
                disabled={loading || (!file && !text)}
                className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Sparkles size={18} />}
                Generate Summary
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {notes.length === 0 ? (
              <div className="col-span-full py-20 flex flex-col items-center justify-center text-foreground/50 bg-card border border-border border-dashed rounded-3xl">
                <FileText size={48} className="mb-4 opacity-50" />
                <p>No notes generated yet.</p>
                <p className="text-sm">Upload a document to get started.</p>
              </div>
            ) : (
              notes.map((note, idx) => (
                <div key={idx} className="bg-card border border-border rounded-3xl p-6 shadow-sm hover:border-primary/30 transition-all cursor-pointer group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-primary transition-colors">{note.title}</h3>
                      <p className="text-xs text-foreground/50">{note.createdAt ? new Date(note.createdAt).toLocaleDateString() : 'Today'}</p>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/70 line-clamp-3 mb-4">
                    {note.summary}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {note.topics?.map((topic: string, i: number) => (
                      <span key={i} className="px-2 py-1 bg-secondary text-foreground/70 text-xs rounded-md">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Notes;
