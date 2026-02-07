import { useState, useEffect } from 'react';

const DebugPanel = () => {
  const [logs, setLogs] = useState([]);
  const [showPanel, setShowPanel] = useState(false);

  useEffect(() => {
    // Intercept console logs
    const originalLog = console.log;
    const originalError = console.error;

    console.log = (...args) => {
      setLogs(prev => [...prev.slice(-50), { type: 'log', message: args.join(' '), time: new Date().toLocaleTimeString() }]);
      originalLog(...args);
    };

    console.error = (...args) => {
      setLogs(prev => [...prev.slice(-50), { type: 'error', message: args.join(' '), time: new Date().toLocaleTimeString() }]);
      originalError(...args);
    };

    return () => {
      console.log = originalLog;
      console.error = originalError;
    };
  }, []);

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      zIndex: 10000
    }}>
      <button
        onClick={() => setShowPanel(!showPanel)}
        style={{
          padding: '10px 15px',
          background: '#667eea',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: 'bold',
          marginBottom: '10px'
        }}
      >
        {showPanel ? '✕ Close Debug' : '🔍 Debug'}
      </button>

      {showPanel && (
        <div style={{
          background: '#222',
          color: '#0f0',
          padding: '15px',
          borderRadius: '6px',
          maxWidth: '400px',
          maxHeight: '300px',
          overflowY: 'auto',
          fontFamily: 'monospace',
          fontSize: '12px',
          border: '1px solid #667eea'
        }}>
          <div style={{ marginBottom: '10px', fontWeight: 'bold', borderBottom: '1px solid #667eea', paddingBottom: '5px' }}>
            Console Logs ({logs.length})
          </div>
          {logs.length === 0 ? (
            <p>No logs yet...</p>
          ) : (
            logs.map((log, idx) => (
              <div key={idx} style={{ marginBottom: '5px', color: log.type === 'error' ? '#f44' : '#0f0' }}>
                <span style={{ color: '#888' }}>[{log.time}]</span> {log.message.substring(0, 100)}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default DebugPanel;
