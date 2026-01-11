"use client";

import { useState } from 'react';
import QRCode from 'react-qr-code';
const styles = 
{
  container:
   { display: 'flex',
    flexDirection: 'column',
     alignItems: 'center', 
     marginTop: '100px',
      fontFamily: 'sans-serif'
     },

  title: 
  { marginBottom: '20px', 
  color: '#333' 
},

  card:
   { padding: '30px', 
   border: '1px solid #ddd', 
   borderRadius: '10px', 
   boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    width: '400px'
   },
  input:{ 
    width: '100%',
   padding: '10px', 
   marginBottom: '15px', 
   borderRadius: '5px', 
   border: '1px solid #ccc'
  },

  btn: {
     width: '100%', 
     padding: '10px',
      backgroundColor: '#0070f3', 
      color: '#fff', 
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer', 
      fontWeight: 'bold' 
    },

  msg: 
  { 
    marginTop: '15px',
     color: 'red', 
     textAlign: 'center'
     },
  result: { marginTop: '20px',
   padding: '10px',
    background: '#f0f0f0',
     borderRadius: '5px', 
     textAlign: 'center'
     },
  link:
   {
     color: '#0070f3', 
     textDecoration: 'none', 
     fontWeight: 'bold' 
    }
};

export default function Home()
{
  const [input, setInput] = useState('');
  const [short, setShort] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleShorten = async () => {
    if (!isValidUrl(input)) {
      setMsg('Please enter a valid URL.');
      return;
    }
    setLoading(true);
    setMsg('');
    setShort('');

    try {
      const res = await fetch('/api/shorten', {
        method: 'POST',
        body: JSON.stringify({ url: input })
      });
      
      const data = await res.json();
      
      if (res.ok) 
      {
        setShort(data.short);
        setMsg('Success!');
      } 
      else 
      {
        setMsg(data.error || 'Something went wrong');
      }
    }
     catch (err)
    {
      setMsg('Server Error');
    }
    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Low-Latency Shortener</h1>
      
      <div style={styles.card}>
        <input 
          type="text" 
          placeholder="Paste long URL here..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={styles.input}
        />
        
        <button onClick={handleShorten} disabled={loading} style={styles.btn}>
          {loading ? 'Processing...' : 'Shorten URL'}
        </button>

        {msg && <p style={styles.msg}>{msg}</p>}

        {short && 
        (
          <div style={styles.result}>
            <p>Your short link:</p>
            <a href={`/${short}`} target="_blank" style={styles.link}>
              {typeof window !== 'undefined' ? window.location.origin : ''}/{short}
            </a>
            <div style={{ marginTop: '10px' }}>
              <QRCode value={`${typeof window !== 'undefined' ? window.location.origin : ''}/${short}`} size={128} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

