<<<<<<< HEAD
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { UserSession } from '../../../../types';
import Modal from '../../../common/Modal';
import { BookOpen, Plus, Trash2 } from 'lucide-react';

interface CurriculumItem {
  id: string;
  title: string;
  category: string;
  targetAudience: string;
  quarter?: string;
  description?: string;
  contentUrl?: string;
  status: string;
}
=======
import React from 'react';
import { UserSession } from '../../../../types';
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3

interface CurriculumViewProps {
  session: UserSession;
}

export default function CurriculumView({ session }: CurriculumViewProps) {
<<<<<<< HEAD
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4002';
  const [items, setItems] = useState<CurriculumItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Sunday School');
  const [targetAudience, setTargetAudience] = useState('All Members');
  const [quarter, setQuarter] = useState('Q1 2027');
  const [description, setDescription] = useState('');

  const fetchCurriculum = async () => {
    try {
      const res = await axios.get(`${baseUrl}/v1/denomination/curriculum`);
      if (res.data?.data) setItems(res.data.data);
    } catch (err) {
      console.error('Failed to fetch curriculum:', err);
    }
  };

  useEffect(() => {
    fetchCurriculum();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    try {
      const res = await axios.post(`${baseUrl}/v1/denomination/curriculum`, {
        title,
        category,
        targetAudience,
        quarter,
        description,
      });
      if (res.data?.data) setItems([res.data.data, ...items]);
      setTitle('');
      setDescription('');
      setShowForm(false);
    } catch (err) {
      console.error('Failed to create curriculum:', err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${baseUrl}/v1/denomination/curriculum/${id}`);
      setItems(items.filter((i) => i.id !== id));
    } catch (err) {
      console.error('Failed to delete curriculum:', err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60 flex justify-between items-center">
        <div>
          <h3 className="text-sm font-bold text-white mb-1">Training & Curriculum</h3>
          <p className="text-xs text-neutral-400">Global training materials and pastoral school resources.</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white rounded-xl"
        >
          <Plus className="w-4 h-4" />
          <span>Add Curriculum</span>
        </button>
      </div>

      <Modal
        open={showForm}
        onClose={() => setShowForm(false)}
        title="Publish Curriculum"
        description="Add a new denomination-wide training manual or study guide."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Curriculum Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5"
            />
            <input
              type="text"
              placeholder="Category (e.g. Sunday School, Discipleship)"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5"
            />
            <input
              type="text"
              placeholder="Target Audience"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5"
            />
            <input
              type="text"
              placeholder="Quarter (e.g. Q1 2027)"
              value={quarter}
              onChange={(e) => setQuarter(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5"
            />
          </div>
          <textarea
            rows={3}
            placeholder="Description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-lg px-3 py-2.5"
          />
          <div className="flex justify-end space-x-2 pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 text-xs text-neutral-400">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 bg-indigo-600 rounded-lg text-xs font-bold text-white">
              Publish Curriculum
            </button>
          </div>
        </form>
      </Modal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((item) => (
          <div key={item.id} className="glass-panel p-6 rounded-2xl border border-neutral-900 space-y-3">
            <div className="flex justify-between items-start">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                <h4 className="text-sm font-bold text-white">{item.title}</h4>
              </div>
              <button onClick={() => handleDelete(item.id)} className="text-neutral-500 hover:text-rose-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 text-[10px]">
              <span className="px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 font-bold">{item.category}</span>
              <span className="px-2 py-0.5 rounded bg-neutral-800 text-neutral-300">{item.targetAudience}</span>
              {item.quarter && <span className="px-2 py-0.5 rounded bg-neutral-900 text-neutral-400 font-mono">{item.quarter}</span>}
            </div>
            {item.description && <p className="text-xs text-neutral-400">{item.description}</p>}
          </div>
        ))}
=======
  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <h3 className="text-sm font-bold text-white mb-2">Training & Curriculum</h3>
        <p className="text-xs text-neutral-400">Global training materials and pastoral school resources.</p>
>>>>>>> c45b142da762edb89527e82ce5dc5a75d817c9d3
      </div>
    </div>
  );
}
