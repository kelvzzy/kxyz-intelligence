'use client';

export default function DiagnosticPage() {
  return (
    <div style={{ backgroundColor: '#000000', padding: '2rem', minHeight: '100vh' }}>
      <style>{`
        .inline-test {
          background-color: #eab308;
          color: #000000;
          padding: 1.5rem;
          border-radius: 0.5rem;
          font-weight: 500;
        }
      `}</style>
      
      <div style={{ maxWidth: '64rem', margin: '0 auto', color: '#ffffff' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '2rem' }}>
          CSS Diagnostic Page
        </h1>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Test 1: Inline Styles (Should Always Work)</h2>
          <button 
            style={{ 
              backgroundColor: '#eab308', 
              color: '#000000', 
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              fontWeight: '500',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Inline Style Button (Should be Yellow)
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Test 2: Style Tag (Should Work)</h2>
          <button className="inline-test">
            Style Tag Button (Should be Yellow)
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Test 3: Tailwind Classes</h2>
          <button className="px-6 py-3 bg-yellow-500 text-black rounded-lg font-medium">
            Tailwind Button (Should be Yellow)
          </button>
        </div>

        <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#1f2937', borderRadius: '0.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>What You Should See:</h3>
          <ul style={{ listStyle: 'disc', paddingLeft: '2rem', lineHeight: '1.75' }}>
            <li>Test 1: Yellow button with black text (inline styles)</li>
            <li>Test 2: Yellow button with black text (style tag)</li>
            <li>Test 3: Yellow button with black text (Tailwind)</li>
          </ul>
          <p style={{ marginTop: '1rem', color: '#9ca3af' }}>
            If Test 1 and 2 work but Test 3 does not, Tailwind CSS is not loading.
            <br />
            If none of them work, there is a browser rendering issue.
          </p>
        </div>

        <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#1f2937', borderRadius: '0.5rem' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Browser Info:</h3>
          <p style={{ color: '#9ca3af' }}>
            Open browser console (F12) and check:
            <br />
            1. Console tab for JavaScript errors
            <br />
            2. Network tab to see if CSS files are loading (look for 404 errors)
            <br />
            3. Elements tab to inspect the button and see what styles are applied
          </p>
        </div>
      </div>
    </div>
  );
}
