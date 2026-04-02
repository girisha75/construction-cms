import React from 'react';

const PageBuilder = () => (
  <div className="p-8">
    <h1 className="text-3xl font-bold mb-8">Page Builder</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="border p-6 rounded-lg">
        <h2>Drag & Drop Editor</h2>
        <p>Visual page builder coming soon</p>
      </div>
      <div className="border p-6 rounded-lg">
        <h2>Content Blocks</h2>
        <p>Dynamic content blocks</p>
      </div>
    </div>
  </div>
);

export default PageBuilder;

