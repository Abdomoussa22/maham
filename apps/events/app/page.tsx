import React from 'react';
import { Button } from '@maham/ui';

export default function Page(){
  return (
    <main className='p-8 space-y-4'>
      <h1 className='text-2xl font-semibold'>Events Management</h1>
      <div className='flex gap-3 flex-wrap'>
        <Button>Default</Button>
        <Button variant='secondary'>Secondary</Button>
      </div>
    </main>
  );
}


