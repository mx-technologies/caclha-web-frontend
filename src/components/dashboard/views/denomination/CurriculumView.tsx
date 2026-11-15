import React from 'react';
import { UserSession } from '../../../../types';

interface CurriculumViewProps {
  session: UserSession;
}

export default function CurriculumView({ session }: CurriculumViewProps) {
  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <h3 className="text-sm font-bold text-white mb-2">Training & Curriculum</h3>
        <p className="text-xs text-neutral-400">Global training materials and pastoral school resources.</p>
      </div>
    </div>
  );
}
