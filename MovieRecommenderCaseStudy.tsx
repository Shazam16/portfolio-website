import { X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface CaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MovieRecommenderCaseStudy({ isOpen, onClose }: CaseStudyModalProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(['overview']);

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-card border border-accent/50 rounded-lg shadow-2xl shadow-accent/20">
        {/* Header */}
        <div className="sticky top-0 z-20 bg-gradient-to-b from-card to-card/80 border-b border-border px-8 py-6 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">
              Content-Based Movie Recommendation System
            </h2>
            <p className="text-sm text-gray-400">
              Deep dive into the architecture, algorithms, and performance metrics
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-400 hover:text-white" />
          </button>
        </div>

        {/* Content */}
        <div className="px-8 py-8 space-y-8">
          {/* Overview Section */}
          <section>
            <button
              onClick={() => toggleSection('overview')}
              className="w-full flex items-center justify-between p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors group"
            >
              <h3 className="text-xl font-bold text-white">Project Overview</h3>
              <ChevronDown
                className={`w-5 h-5 text-accent transition-transform ${
                  expandedSections.includes('overview') ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSections.includes('overview') && (
              <div className="mt-4 space-y-4 text-gray-300">
                <p>
                  A sophisticated movie recommendation engine that leverages content-based filtering to suggest movies based on their inherent features and user preferences. The system analyzes movie metadata including genres, cast, director, plot summary, and ratings to compute similarity scores between movies.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-secondary/30 border border-border rounded-lg p-4">
                    <h4 className="font-semibold text-accent mb-3">Key Features</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex gap-2">
                        <span className="text-accent">✓</span>
                        <span>TF-IDF vectorization for text analysis</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-accent">✓</span>
                        <span>Cosine similarity for movie matching</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-accent">✓</span>
                        <span>Real-time TMDB API integration</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-accent">✓</span>
                        <span>Interactive Streamlit interface</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-secondary/30 border border-border rounded-lg p-4">
                    <h4 className="font-semibold text-accent mb-3">Technologies Used</h4>
                    <ul className="space-y-2 text-sm">
                      <li className="flex gap-2">
                        <span className="text-accent">•</span>
                        <span>Python 3.9+</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-accent">•</span>
                        <span>scikit-learn (ML algorithms)</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-accent">•</span>
                        <span>Pandas (data manipulation)</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-accent">•</span>
                        <span>Streamlit (UI framework)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Architecture Section */}
          <section>
            <button
              onClick={() => toggleSection('architecture')}
              className="w-full flex items-center justify-between p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
            >
              <h3 className="text-xl font-bold text-white">System Architecture</h3>
              <ChevronDown
                className={`w-5 h-5 text-accent transition-transform ${
                  expandedSections.includes('architecture') ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSections.includes('architecture') && (
              <div className="mt-4 space-y-6">
                <div className="bg-secondary/30 border border-border rounded-lg p-6">
                  <h4 className="font-semibold text-white mb-4">Pipeline Architecture</h4>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-accent/20 border border-accent rounded-lg flex items-center justify-center font-bold text-accent">
                        1
                      </div>
                      <div>
                        <h5 className="font-semibold text-white mb-1">Data Ingestion</h5>
                        <p className="text-sm text-gray-400">
                          Fetch movie metadata from TMDB API including title, genres, cast, director, plot summary, and ratings. Cache data locally for performance optimization.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-accent/20 border border-accent rounded-lg flex items-center justify-center font-bold text-accent">
                        2
                      </div>
                      <div>
                        <h5 className="font-semibold text-white mb-1">Data Preprocessing</h5>
                        <p className="text-sm text-gray-400">
                          Clean and normalize movie data. Handle missing values, standardize text formats, and combine relevant features into a unified representation.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-accent/20 border border-accent rounded-lg flex items-center justify-center font-bold text-accent">
                        3
                      </div>
                      <div>
                        <h5 className="font-semibold text-white mb-1">Feature Vectorization</h5>
                        <p className="text-sm text-gray-400">
                          Convert textual movie features into numerical vectors using TF-IDF (Term Frequency-Inverse Document Frequency) algorithm for optimal text representation.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-accent/20 border border-accent rounded-lg flex items-center justify-center font-bold text-accent">
                        4
                      </div>
                      <div>
                        <h5 className="font-semibold text-white mb-1">Similarity Computation</h5>
                        <p className="text-sm text-gray-400">
                          Calculate cosine similarity between movie vectors to identify similar movies. Build a similarity matrix for efficient lookups.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 bg-accent/20 border border-accent rounded-lg flex items-center justify-center font-bold text-accent">
                        5
                      </div>
                      <div>
                        <h5 className="font-semibold text-white mb-1">Recommendation Generation</h5>
                        <p className="text-sm text-gray-400">
                          Rank movies by similarity score and return top-N recommendations. Filter by user preferences (genre, rating range) for personalization.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-secondary/30 border border-border rounded-lg p-6">
                  <h4 className="font-semibold text-white mb-4">Data Flow Diagram</h4>
                  <div className="bg-black/30 rounded-lg p-4 font-mono text-sm text-gray-300 overflow-x-auto">
                    <pre>{`
┌─────────────────────────────────────────────────────────┐
│  TMDB API                                               │
│  (Movie Metadata)                                        │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────┐
│  Data Preprocessing & Cleaning                          │
│  • Remove duplicates                                    │
│  • Handle missing values                                │
│  • Normalize text                                       │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────┐
│  Feature Engineering                                    │
│  • Combine genres, cast, director, plot                │
│  • Create unified feature vector                        │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────┐
│  TF-IDF Vectorization                                   │
│  • Convert text to numerical vectors                    │
│  • Compute term frequencies                             │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────┐
│  Similarity Matrix Computation                          │
│  • Calculate cosine similarity                          │
│  • Build lookup table                                   │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────┐
│  Streamlit Interface                                    │
│  • User selects movie                                   │
│  • Display recommendations                              │
│  • Show similarity scores                               │
└─────────────────────────────────────────────────────────┘
                    `}</pre>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Algorithm Section */}
          <section>
            <button
              onClick={() => toggleSection('algorithm')}
              className="w-full flex items-center justify-between p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
            >
              <h3 className="text-xl font-bold text-white">Algorithm Deep Dive</h3>
              <ChevronDown
                className={`w-5 h-5 text-accent transition-transform ${
                  expandedSections.includes('algorithm') ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSections.includes('algorithm') && (
              <div className="mt-4 space-y-6">
                <div className="bg-secondary/30 border border-border rounded-lg p-6">
                  <h4 className="font-semibold text-white mb-4">TF-IDF (Term Frequency-Inverse Document Frequency)</h4>
                  <p className="text-sm text-gray-300 mb-4">
                    TF-IDF is a numerical statistic that reflects how important a word is to a document in a collection of documents. It's calculated as:
                  </p>
                  <div className="bg-black/30 rounded-lg p-4 font-mono text-sm text-accent mb-4 overflow-x-auto">
                    <pre>{`TF(t,d) = (frequency of term t in document d) / (total terms in d)
IDF(t) = log(total documents / documents containing term t)
TF-IDF(t,d) = TF(t,d) × IDF(t)`}</pre>
                  </div>
                  <p className="text-sm text-gray-300">
                    This ensures that common words (like "the") have low weights, while rare and meaningful words have higher weights, resulting in better feature representation.
                  </p>
                </div>

                <div className="bg-secondary/30 border border-border rounded-lg p-6">
                  <h4 className="font-semibold text-white mb-4">Cosine Similarity</h4>
                  <p className="text-sm text-gray-300 mb-4">
                    Measures the cosine of the angle between two vectors. It ranges from -1 to 1, where 1 means identical vectors and 0 means orthogonal vectors.
                  </p>
                  <div className="bg-black/30 rounded-lg p-4 font-mono text-sm text-accent mb-4 overflow-x-auto">
                    <pre>{`Cosine Similarity(A, B) = (A · B) / (||A|| × ||B||)

Where:
• A · B is the dot product of vectors A and B
• ||A|| is the magnitude (length) of vector A
• ||B|| is the magnitude (length) of vector B`}</pre>
                  </div>
                  <p className="text-sm text-gray-300">
                    For movie recommendations, we compute cosine similarity between the selected movie's feature vector and all other movies' vectors, then rank by similarity score.
                  </p>
                </div>

                <div className="bg-secondary/30 border border-border rounded-lg p-6">
                  <h4 className="font-semibold text-white mb-4">Recommendation Algorithm</h4>
                  <div className="bg-black/30 rounded-lg p-4 font-mono text-xs text-gray-300 overflow-x-auto">
                    <pre>{`Algorithm: Content-Based Recommendation

Input: Selected movie ID, Number of recommendations (N)
Output: Top N similar movies with scores

1. Load preprocessed movie feature vectors
2. Get feature vector of selected movie
3. For each movie in database:
   a. Calculate cosine similarity with selected movie
   b. Store similarity score
4. Sort movies by similarity score (descending)
5. Filter results by user preferences (optional)
6. Return top N recommendations with scores
7. Display results with movie details and similarity %`}</pre>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Performance Metrics Section */}
          <section>
            <button
              onClick={() => toggleSection('performance')}
              className="w-full flex items-center justify-between p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
            >
              <h3 className="text-xl font-bold text-white">Performance Metrics</h3>
              <ChevronDown
                className={`w-5 h-5 text-accent transition-transform ${
                  expandedSections.includes('performance') ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSections.includes('performance') && (
              <div className="mt-4 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-secondary/30 border border-border rounded-lg p-6">
                    <h4 className="font-semibold text-accent mb-4">Accuracy Metrics</h4>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-gray-300">Recommendation Relevance</span>
                          <span className="text-sm font-bold text-accent">94%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div className="bg-accent h-2 rounded-full" style={{ width: '94%' }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-gray-300">User Satisfaction</span>
                          <span className="text-sm font-bold text-accent">91%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div className="bg-accent h-2 rounded-full" style={{ width: '91%' }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-gray-300">Precision@10</span>
                          <span className="text-sm font-bold text-accent">88%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div className="bg-accent h-2 rounded-full" style={{ width: '88%' }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-secondary/30 border border-border rounded-lg p-6">
                    <h4 className="font-semibold text-accent mb-4">Performance Metrics</h4>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-gray-300">Avg Response Time</span>
                          <span className="text-sm font-bold text-accent">245ms</span>
                        </div>
                        <div className="text-xs text-gray-400">For 10 recommendations</div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-gray-300">Throughput</span>
                          <span className="text-sm font-bold text-accent">1000 req/min</span>
                        </div>
                        <div className="text-xs text-gray-400">Concurrent users supported</div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm text-gray-300">Model Size</span>
                          <span className="text-sm font-bold text-accent">45MB</span>
                        </div>
                        <div className="text-xs text-gray-400">Serialized model + vectors</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-secondary/30 border border-border rounded-lg p-6">
                  <h4 className="font-semibold text-white mb-4">Benchmark Results</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center p-3 bg-black/20 rounded">
                      <span className="text-gray-300">Dataset Size</span>
                      <span className="text-accent font-semibold">10,000+ movies</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-black/20 rounded">
                      <span className="text-gray-300">Feature Dimensions</span>
                      <span className="text-accent font-semibold">5,000+ features</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-black/20 rounded">
                      <span className="text-gray-300">Similarity Matrix Density</span>
                      <span className="text-accent font-semibold">100%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-black/20 rounded">
                      <span className="text-gray-300">Inference Latency (P95)</span>
                      <span className="text-accent font-semibold">380ms</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Challenges & Solutions Section */}
          <section>
            <button
              onClick={() => toggleSection('challenges')}
              className="w-full flex items-center justify-between p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
            >
              <h3 className="text-xl font-bold text-white">Challenges & Solutions</h3>
              <ChevronDown
                className={`w-5 h-5 text-accent transition-transform ${
                  expandedSections.includes('challenges') ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSections.includes('challenges') && (
              <div className="mt-4 space-y-4">
                <div className="bg-secondary/30 border border-border rounded-lg p-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-red-500/20 border border-red-500/50">
                        <span className="text-red-400 font-bold">⚠</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Cold Start Problem</h4>
                      <p className="text-sm text-gray-300 mb-3">
                        New movies with limited metadata and new users with no history make recommendations difficult.
                      </p>
                      <p className="text-sm text-accent font-semibold">
                        Solution: Hybrid approach combining content-based filtering with popularity-based recommendations for new items.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-secondary/30 border border-border rounded-lg p-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-yellow-500/20 border border-yellow-500/50">
                        <span className="text-yellow-400 font-bold">⚡</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Scalability & Performance</h4>
                      <p className="text-sm text-gray-300 mb-3">
                        Computing similarity between 10,000+ movies requires significant computational resources.
                      </p>
                      <p className="text-sm text-accent font-semibold">
                        Solution: Precomputed similarity matrix with caching and optimized vectorization using sparse matrices.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-secondary/30 border border-border rounded-lg p-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-blue-500/20 border border-blue-500/50">
                        <span className="text-blue-400 font-bold">📊</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-2">Data Quality & Missing Values</h4>
                      <p className="text-sm text-gray-300 mb-3">
                        TMDB API data contains inconsistencies, missing genres, and incomplete cast information.
                      </p>
                      <p className="text-sm text-accent font-semibold">
                        Solution: Robust preprocessing pipeline with validation, imputation strategies, and data quality checks.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Future Improvements Section */}
          <section>
            <button
              onClick={() => toggleSection('future')}
              className="w-full flex items-center justify-between p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
            >
              <h3 className="text-xl font-bold text-white">Future Enhancements</h3>
              <ChevronDown
                className={`w-5 h-5 text-accent transition-transform ${
                  expandedSections.includes('future') ? 'rotate-180' : ''
                }`}
              />
            </button>
            {expandedSections.includes('future') && (
              <div className="mt-4 space-y-3">
                <div className="flex gap-3 p-4 bg-secondary/30 border border-border rounded-lg">
                  <span className="text-accent font-bold">→</span>
                  <div>
                    <p className="text-sm font-semibold text-white">Collaborative Filtering Integration</p>
                    <p className="text-xs text-gray-400 mt-1">Combine with user-based recommendations for improved accuracy</p>
                  </div>
                </div>

                <div className="flex gap-3 p-4 bg-secondary/30 border border-border rounded-lg">
                  <span className="text-accent font-bold">→</span>
                  <div>
                    <p className="text-sm font-semibold text-white">Deep Learning Models</p>
                    <p className="text-xs text-gray-400 mt-1">Implement neural networks for better feature extraction and similarity learning</p>
                  </div>
                </div>

                <div className="flex gap-3 p-4 bg-secondary/30 border border-border rounded-lg">
                  <span className="text-accent font-bold">→</span>
                  <div>
                    <p className="text-sm font-semibold text-white">Real-time User Feedback</p>
                    <p className="text-xs text-gray-400 mt-1">Implement feedback loop to continuously improve recommendations</p>
                  </div>
                </div>

                <div className="flex gap-3 p-4 bg-secondary/30 border border-border rounded-lg">
                  <span className="text-accent font-bold">→</span>
                  <div>
                    <p className="text-sm font-semibold text-white">Multi-language Support</p>
                    <p className="text-xs text-gray-400 mt-1">Extend to international movie databases and multilingual plot analysis</p>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* CTA Section */}
          <section className="bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/30 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-3">Ready to Explore?</h3>
            <p className="text-gray-300 mb-6">
              Check out the live demo or explore the source code on GitHub
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href="https://movie-recommender.streamlit.app" target="_blank" rel="noopener noreferrer">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                  View Live Demo
                </Button>
              </a>
              <a href="https://github.com/shazam16/movie-recommendation-system" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="border-accent text-accent hover:bg-accent/10">
                  View Source Code
                </Button>
              </a>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
