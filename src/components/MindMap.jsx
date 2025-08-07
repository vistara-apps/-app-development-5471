import React, { useState } from 'react';
import { ZoomIn, ZoomOut, Download } from 'lucide-react';

const MindMap = ({ data, subscriptionPlan }) => {
  const [selectedNode, setSelectedNode] = useState(null);
  const [zoom, setZoom] = useState(1);

  const handleExport = () => {
    if (subscriptionPlan === 'free') {
      alert('Export feature is available with Premium subscription');
      return;
    }
    alert('Exporting mind map as PDF...');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h3 className="text-2xl font-bold">Interactive Mind Map</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn btn-secondary"
            onClick={() => setZoom(Math.max(0.5, zoom - 0.1))}
          >
            <ZoomOut size={16} />
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => setZoom(Math.min(2, zoom + 0.1))}
          >
            <ZoomIn size={16} />
          </button>
          <button 
            className="btn btn-primary"
            onClick={handleExport}
          >
            <Download size={16} />
            Export PDF
          </button>
        </div>
      </div>

      {subscriptionPlan === 'free' && (
        <div className="card mb-4" style={{ background: '#fef3c7', border: '1px solid #fbbf24' }}>
          <p><strong>Free Plan:</strong> You're viewing a basic mind map. Upgrade to Premium for interactive features, animations, and export capabilities.</p>
        </div>
      )}

      <div 
        style={{ 
          transform: `scale(${zoom})`, 
          transformOrigin: 'center top',
          transition: 'transform 0.2s ease',
          overflow: 'auto',
          padding: '20px',
          minHeight: '400px'
        }}
      >
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          gap: '32px'
        }}>
          {/* Central Node */}
          <div 
            className="mindmap-node mindmap-central"
            onClick={() => setSelectedNode('central')}
            style={{
              transform: selectedNode === 'central' ? 'scale(1.1)' : 'scale(1)',
              cursor: subscriptionPlan === 'premium' ? 'pointer' : 'default'
            }}
          >
            {data.central}
          </div>

          {/* Branches */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '24px',
            width: '100%',
            maxWidth: '1000px'
          }}>
            {data.branches.map((branch, branchIndex) => (
              <div key={branchIndex} style={{ textAlign: 'center' }}>
                <div 
                  className="mindmap-node mindmap-branch"
                  onClick={() => setSelectedNode(`branch-${branchIndex}`)}
                  style={{
                    transform: selectedNode === `branch-${branchIndex}` ? 'scale(1.05)' : 'scale(1)',
                    cursor: subscriptionPlan === 'premium' ? 'pointer' : 'default',
                    marginBottom: '16px'
                  }}
                >
                  {branch.title}
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {branch.leaves.map((leaf, leafIndex) => (
                    <div 
                      key={leafIndex}
                      className="mindmap-node mindmap-leaf"
                      onClick={() => setSelectedNode(`leaf-${branchIndex}-${leafIndex}`)}
                      style={{
                        transform: selectedNode === `leaf-${branchIndex}-${leafIndex}` ? 'scale(1.05)' : 'scale(1)',
                        cursor: subscriptionPlan === 'premium' ? 'pointer' : 'default'
                      }}
                    >
                      {leaf}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedNode && subscriptionPlan === 'premium' && (
        <div className="card mt-4" style={{ background: '#f0f9ff', border: '1px solid #0ea5e9' }}>
          <h4 className="font-semibold mb-2">Node Details</h4>
          <p>Selected: {selectedNode}</p>
          <p className="text-sm text-gray-600">
            Premium feature: Click on any node to see detailed explanations and related concepts.
          </p>
        </div>
      )}
    </div>
  );
};

export default MindMap;