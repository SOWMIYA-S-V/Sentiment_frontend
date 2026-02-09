import React, { useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components for visualization
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function App() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Your actual live Render URL
  const backendURL = "https://deployment-sentiment-analyzer.onrender.com/analyze";

  const handleAnalyze = async () => {
    if (!text) return alert("Please enter some text!");
    
    setLoading(true);
    try {
      // Sending the request to your cloud-hosted backend
      const response = await axios.post(backendURL, { text: text });
      setResult(response.data);
    } catch (error) {
      console.error("Error connecting to backend", error);
      alert("Backend error. Note: Free Render instances may take a minute to 'wake up'.");
    } finally {
      setLoading(false);
    }
  };

  // Prepare data for the Visual Analytics chart
  const chartData = {
    labels: ['Sentiment Score (Polarity)'],
    datasets: [
      {
        label: 'Score',
        data: result ? [result.score] : [0],
        backgroundColor: result?.score >= 0 ? 'rgba(75, 192, 192, 0.6)' : 'rgba(255, 99, 132, 0.6)',
        borderColor: result?.score >= 0 ? 'rgba(75, 192, 192, 1)' : 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'Segoe UI, sans-serif', maxWidth: '800px', margin: 'auto' }}>
      <header style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1>Product Sentiment Analyzer</h1>
        <p>Analyze customer reviews in real-time</p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <textarea
          style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid #ccc' }}
          placeholder="Paste your product review here..."
          rows="6"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        
        <button 
          onClick={handleAnalyze} 
          disabled={loading}
          style={{ 
            padding: '12px', 
            backgroundColor: '#007bff', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer' 
          }}
        >
          {loading ? "Analyzing..." : "Analyze Sentiment"}
        </button>
      </div>

      {result && (
        <div style={{ marginTop: '40px', borderTop: '2px solid #eee', paddingTop: '20px' }}>
          <h2>Result: <span style={{ color: result.score >= 0 ? 'green' : 'red' }}>{result.sentiment}</span></h2>
          <p><strong>Polarity Score:</strong> {result.score}</p>
          
          <div style={{ height: '300px', marginTop: '20px' }}>
            <Bar 
              data={chartData} 
              options={{ responsive: true, maintainAspectRatio: false }} 
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;