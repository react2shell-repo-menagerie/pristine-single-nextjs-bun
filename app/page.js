export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>CVE-2025-66478 Test Application (Bun)</h1>
      <p>This is a test application for verifying the React2Shell vulnerability using Bun package manager.</p>

      <div style={{ marginTop: '2rem' }}>
        <h2>Test Commands:</h2>
        <ul>
          <li><code>bun test</code> - Check for vulnerabilities</li>
          <li><code>bun run fix</code> - Apply security patches</li>
        </ul>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h3>Package Versions:</h3>
        <pre style={{ background: '#f0f0f0', padding: '1rem', borderRadius: '4px' }}>
{JSON.stringify({
  next: process.env.npm_package_dependencies_next || 'unknown',
  react: process.env.npm_package_dependencies_react || 'unknown',
  'react-dom': process.env.npm_package_dependencies_react_dom || 'unknown',
}, null, 2)}
        </pre>
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', background: '#fff3cd', borderRadius: '4px' }}>
        <h3>Bun-Specific Notes:</h3>
        <ul>
          <li>Uses <code>bun.lockb</code> for dependency resolution (binary lockfile format)</li>
          <li>Bun is an all-in-one JavaScript runtime and toolkit</li>
          <li>Faster installation and execution compared to npm/yarn</li>
        </ul>
      </div>
    </main>
  )
}
