import React, { useContext, useState } from 'react';
import { Search, Settings, AlertCircle } from 'lucide-react';
import API from '../../utils/api';
import UserContext from '../../context/UserContext';
import { Sidebar } from '../../components/Sidebar';
import { Topbar } from '../../components/Topbar';
import DimensionsContext from '../../context/DimensionsContext';

const Playground = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { dimensions } = useContext(DimensionsContext);
    const [selectedDimension, setSelectedDimension] = useState(null);
    const { token } = useContext(UserContext);
    // console.log('User token:', token); // Debugging line to check token availability

    const handleDimensionChange = (e) => {
        const dim = dimensions.find((d) => d.id === e.target.value);
        setSelectedDimension(dim || null);
    };



    // Configurable parameters
    const [centroidTopK, setCentroidTopK] = useState(3);
    const [exampleTopK, setExampleTopK] = useState(100);
    const [margin, setMargin] = useState(0.03);
    const [strictnessShift, setStrictnessShift] = useState(0);
    const [topN, setTopN] = useState(10);

    const runClassification = async () => {
        if (!query.trim()) return;

        setLoading(true);
        setError('');
        setResults(null);

        try {
            const response = await API.post(
                "/playground/query-classifier",
                {
                    query,
                    centroidTopK,
                    exampleTopK,
                    margin,
                    strictnessShift,
                    topN,
                    dimensions: selectedDimension ? [selectedDimension] : [], // 👈 send array
                },
                {
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.data

            if (!data.success) {
                throw new Error(data.message || 'Classification failed');
            }
            console.log('Classification response data:', data);


            setResults(data);
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'An error occurred');
        } finally {
            setLoading(false);
        }
    };

    const StatsCard = ({ title, value, description, status = 'neutral' }) => {
        const statusColors = {
            success: 'text-green-600 bg-green-50 border-green-200',
            warning: 'text-yellow-600 bg-yellow-50 border-yellow-200',
            error: 'text-red-600 bg-red-50 border-red-200',
            neutral: 'text-gray-600 bg-gray-50 border-gray-200'
        };

        return (
            <div className={`p-3 rounded-lg border ${statusColors[status]}`}>
                <div className="font-medium text-sm">{title}</div>
                <div className="text-2xl font-bold">{value}</div>
                {description && <div className="text-xs mt-1">{description}</div>}
            </div>
        );
    };

    const ExampleResult = ({ example }) => (
        <div className="p-3 rounded border bg-blue-50 border-blue-200">
            <div className="font-medium text-sm mb-1">Score: {example.score.toFixed(4)}</div>
            <div className="text-sm text-gray-600 mb-2">Scale: {example.scale}</div>
            <div className="text-sm">{example.text}</div>
        </div>
    );

    // console.log(results.decision.bestMatch);

    return (
        <div className="flex min-h-screen bg-[#F5F5F5] overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-16 md:ml-20 min-w-0">
                <Topbar title="API Testing" />
                <div className="min-h-screen p-6">
                    <div className="max-w-6xl mx-auto space-y-6">
                        {/* Controls */}
                        <div className="p-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Query Input */}
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Test Query<span className='text-red-500'>*</span>
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={query}
                                            onChange={(e) => setQuery(e.target.value)}
                                            placeholder="Enter your test query..."
                                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-800 focus:border-transparent"
                                            onKeyPress={(e) => e.key === 'Enter' && runClassification()}
                                        />
                                        <Search className="absolute right-3 top-2.5 w-4 h-4 text-gray-400" />
                                    </div>
                                </div>

                                {/* Parameters */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        <Settings className="inline w-4 h-4 mr-1" />
                                        Search Parameters
                                    </label>
                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">Centroid Top K</label>
                                            <input
                                                type="number"
                                                value={centroidTopK}
                                                onChange={(e) => setCentroidTopK(parseInt(e.target.value))}
                                                min="1"
                                                max="10"
                                                className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">Example Top K</label>
                                            <input
                                                type="number"
                                                value={exampleTopK}
                                                onChange={(e) => setExampleTopK(parseInt(e.target.value))}
                                                min="10"
                                                max="500"
                                                className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">Margin</label>
                                            <input
                                                type="number"
                                                value={margin}
                                                onChange={(e) => setMargin(parseFloat(e.target.value))}
                                                min="0"
                                                max="0.1"
                                                step="0.01"
                                                className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Strictness & Output
                                    </label>
                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">Top N Results</label>
                                            <input
                                                type="number"
                                                value={topN}
                                                onChange={(e) => setTopN(parseInt(e.target.value))}
                                                min="1"
                                                max="50"
                                                className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">Dimension<span className='text-red-500'>*</span></label>
                                            <select
                                                value={selectedDimension?.id || ""}
                                                onChange={handleDimensionChange}
                                                className="px-2 py-1 text-sm border border-gray-300 rounded bg-white w-full"
                                            >
                                                <option value="">Select a Dimension</option>
                                                {dimensions?.map((dim) => (
                                                    <option key={dim.id} value={dim.id}>
                                                        {dim.title}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs text-gray-500 mb-1">
                                                Strictness Shift ({strictnessShift >= 0 ? '+' : ''}{strictnessShift})
                                            </label>
                                            <input
                                                type="range"
                                                value={strictnessShift}
                                                onChange={(e) => setStrictnessShift(parseFloat(e.target.value))}
                                                min="-0.05"
                                                max="0.05"
                                                step="0.01"
                                                className="w-full"
                                            />
                                            <div className="flex justify-between text-xs text-gray-400">
                                                <span>Looser</span>
                                                <span>Stricter</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={runClassification}
                                disabled={loading || !query.trim()}
                                className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                            >
                                {loading ? 'Running Classification...' : 'Run Classification'}
                            </button>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                <div className="flex items-center gap-2">
                                    <AlertCircle className="w-5 h-5 text-red-600" />
                                    <span className="text-red-800 font-medium">Error</span>
                                </div>
                                <p className="text-red-700 mt-1">{error}</p>
                            </div>
                        )}

                        {/* Results */}
                        {results && (
                            <div className="space-y-6">
                                {/* Query */}
                                <div className="bg-white rounded-lg shadow-sm p-6">
                                    <h2 className="text-lg font-semibold mb-4">Query</h2>
                                    <div className="text-gray-800">{results.query}</div>
                                </div>

                                {/* Best Match */}
                                {results.success && (
                                    <div className="bg-white rounded-lg shadow-sm p-6">
                                        <h2 className="text-lg font-semibold mb-4">Best Match</h2>
                                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                                            <div className="font-medium text-green-800">
                                                {results.bestDimension} - {results.bestScale}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Decision (if LLM tie-breaker was used) */}
                                {results.decision && (
                                    <div className="bg-white rounded-lg shadow-sm p-6">
                                        <h2 className="text-lg font-semibold mb-4">Decision (LLM)</h2>
                                        <p className="text-gray-700"><strong>Best Match:</strong> {results.decision.bestMatch}</p>
                                        <p className="text-gray-600 mt-2">{results.decision.explanation}</p>
                                        <p className="text-xs text-gray-400 mt-1">Score: {results.decision.score?.toFixed(4)}</p>
                                    </div>
                                )}

                                {/* Stats Overview */}
                                <div className="bg-white rounded-lg shadow-sm p-6">
                                    <h2 className="text-lg font-semibold mb-4">Classification Stats</h2>
                                    <pre className="text-xs bg-gray-50 p-3 rounded overflow-x-auto">
                                        {JSON.stringify(results.stats, null, 2)}
                                    </pre>
                                </div>

                                {/* Debug Info */}
                                {results.debug && (
                                    <div className="bg-white rounded-lg shadow-sm p-6">
                                        <h2 className="text-lg font-semibold mb-4">Debug Info</h2>
                                        <pre className="text-xs bg-gray-50 p-3 rounded overflow-x-auto">
                                            {JSON.stringify(results.debug, null, 2)}
                                        </pre>
                                    </div>
                                )}

                                {/* Dimension Results */}
                                {results.dimensionResults?.length > 0 && (
                                    <div className="bg-white rounded-lg shadow-sm p-6">
                                        <h2 className="text-lg font-semibold mb-4">Dimension Results</h2>
                                        {results.dimensionResults.map((dim, idx) => (
                                            <div key={idx} className="mb-6">
                                                <h3 className="text-lg font-semibold">{dim.dimension}</h3>

                                                {/* Centroids */}
                                                <h4 className="font-medium mt-2 mb-1">Centroids</h4>
                                                <div className="space-y-2">
                                                    {dim.centroids?.map((c, i) => (
                                                        <div key={i} className={`p-2 text-sm rounded border ${c.passed ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                                                            Score: {c.score.toFixed(4)} | Threshold: {c.threshold?.toFixed(4)} | Adjusted: {c.adjustedThreshold?.toFixed(4)} → {c.passed ? '✅' : '❌'}
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Example Debug */}
                                                <h4 className="font-medium mt-4 mb-1">Example Debug</h4>
                                                <div className="space-y-2">
                                                    {dim.exampleDebug?.slice(0, 10).map((ex, i) => ( // limit to 10 for UI
                                                        <div key={i} className={`p-2 text-sm rounded border ${ex.passed ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                                                            Score: {ex.score.toFixed(4)} | Threshold: {ex.threshold?.toFixed(4)} | Adjusted: {ex.adjustedThreshold?.toFixed(4)} → {ex.passed ? '✅' : '❌'}
                                                            <div className="text-xs text-gray-600">
                                                                Scale: {ex.scale} | {ex.text}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Final Top Examples */}
                                                <h4 className="font-medium mt-4 mb-1">Final Top Examples</h4>
                                                <div className="grid gap-2">
                                                    {dim.examples?.map((ex, i) => (
                                                        <div key={i} className="p-2 text-sm rounded border bg-blue-50 border-blue-200">
                                                            <div className="font-medium">{ex.text}</div>
                                                            <div className="text-xs text-gray-600">Scale: {ex.scale} | Score: {ex.score.toFixed(4)}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* Global Top Examples */}
                                {results.examples?.length > 0 && (
                                    <div className="bg-white rounded-lg shadow-sm p-6">
                                        <h2 className="text-lg font-semibold mb-4">Global Top Examples</h2>
                                        {results.examples.map((ex, idx) => (
                                            <div key={idx} className="p-2 text-sm rounded border bg-gray-50">
                                                <div className="font-medium">{ex.text}</div>
                                                <div className="text-xs text-gray-600">Scale: {ex.scale} | Score: {ex.score.toFixed(4)}</div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div >
    );
};

export default Playground;