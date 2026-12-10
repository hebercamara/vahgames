import React from 'react';
import GeneralRanking from '../../components/GeneralRanking';

export default function RankingScreen() {
  return (
    <div className="px-4 pt-4">
      <h1 className="mb-4 font-display text-[20px] font-black uppercase text-ink">Ranking</h1>
      <GeneralRanking />
    </div>
  );
}
