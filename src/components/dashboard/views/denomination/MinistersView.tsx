import React from 'react';
import { UserSession } from '../../../../types';

interface MinistersViewProps {
  session: UserSession;
}

export default function MinistersView({ session }: MinistersViewProps) {
  return (
    <div className="space-y-6">
      <div className="bg-neutral-900/40 p-6 rounded-2xl border border-neutral-900/60">
        <h3 className="text-sm font-bold text-white mb-2">Ordained Ministers</h3>
        <p className="text-xs text-neutral-400">Ordination records and minister credentials.</p>
      </div>
    </div>
  );
}
