import { useState } from 'react';

const SUPPORTED_CHAINS = [
  { id: 'evm', name: 'Ethereum/EVM', icon: '⟠' },
  { id: 'solana', name: 'Solana', icon: '◎' },
  { id: 'multiversx', name: 'MultiversX', icon: '✧' },
  { id: 'near', name: 'NEAR', icon: '☀' },
  { id: 'ton', name: 'TON', icon: '💎' },
];

function App() {
  const [demosConnected, setDemosConnected] = useState(false);
  const [demosAddress, setDemosAddress] = useState('');
  const [linkedWallets, setLinkedWallets] = useState<{chain: string; address: string}[]>([]);

  const connectDemos = async () => {
    // In production, this would use the Demos wallet extension
    const mockAddress = 'demos' + Math.random().toString(16).slice(2, 66);
    setDemosAddress(mockAddress);
    setDemosConnected(true);
  };

  const linkWallet = (chainId: string) => {
    // In production, this would trigger the external wallet connection
    const mockAddress = chainId === 'evm'
      ? '0x' + Math.random().toString(16).slice(2, 42)
      : Math.random().toString(36).slice(2, 46);

    setLinkedWallets(prev => [...prev, { chain: chainId, address: mockAddress }]);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800 px-6 py-4">
        <h1 className="text-xl font-semibold max-w-4xl mx-auto">Wallet Linker</h1>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Link Your Wallets</h2>
          <p className="text-zinc-400">
            Connect multiple blockchain wallets to your unified Demos identity
          </p>
        </div>

        {!demosConnected ? (
          <div className="bg-zinc-900 rounded-lg p-8 border border-zinc-800 text-center">
            <h3 className="text-xl font-semibold mb-2">Connect Your Demos Wallet</h3>
            <p className="text-zinc-400 mb-6">Start by connecting your Demos identity</p>
            <button
              onClick={connectDemos}
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-medium transition-colors"
            >
              Connect Demos
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-zinc-900 rounded-lg p-6 border border-zinc-800">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-green-400 text-xl">✓</span>
                <div>
                  <p className="text-sm text-zinc-500">Demos Identity</p>
                  <p className="font-mono text-sm truncate max-w-md">{demosAddress}</p>
                </div>
              </div>

              {linkedWallets.length > 0 && (
                <div className="border-t border-zinc-800 pt-4 mt-4">
                  <p className="text-sm text-zinc-500 mb-3">Linked Wallets</p>
                  <div className="space-y-2">
                    {linkedWallets.map((wallet, i) => (
                      <div key={i} className="flex items-center gap-2 bg-zinc-800 rounded-lg px-3 py-2">
                        <span className="text-blue-400 uppercase text-xs font-medium">{wallet.chain}</span>
                        <span className="font-mono text-xs text-zinc-400 truncate">{wallet.address}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SUPPORTED_CHAINS.map(chain => {
                const isLinked = linkedWallets.some(w => w.chain === chain.id);
                return (
                  <button
                    key={chain.id}
                    onClick={() => !isLinked && linkWallet(chain.id)}
                    disabled={isLinked}
                    className={`bg-zinc-900 rounded-lg p-6 border border-zinc-800 text-left transition-all ${
                      isLinked ? 'opacity-50' : 'hover:border-zinc-600 hover:bg-zinc-800'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{chain.icon}</span>
                      <span className="font-medium">{chain.name}</span>
                    </div>
                    <p className="text-sm text-zinc-500">
                      {isLinked ? '✓ Connected' : 'Click to link'}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <p className="mt-12 text-center text-sm text-zinc-600">
          Powered by Demos Cross-Context Identity (CCI)
        </p>
      </main>
    </div>
  );
}

export default App;