import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import Sem1Block1TestClient from './Sem1Block1TestClient';

export const metadata: Metadata = {
  title: 'Semester 1 Block 1 Mock Test: BCS-012 & BCS-111 | NextSem BCA',
  description:
    'Interactive 30-question Semester 1 Block 1 test covering BCS-012 Basic Mathematics (Determinants, Matrices, Mathematical Induction) and BCS-111 Computer Basics & PC Software (Hardware, Architecture, Memory, I/O).',
  alternates: { canonical: '/tests/sem1-block1' },
};

export default function Sem1Block1TestPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#060c18] text-slate-100 flex items-center justify-center text-sm font-mono">
          Loading Semester 1 Block 1 Test...
        </div>
      }
    >
      <Sem1Block1TestClient />
    </Suspense>
  );
}
