import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Dynamically import the QR library only when needed (keeps bundle small)
async function loadScanner() {
  const { Html5Qrcode } = await import('html5-qrcode');
  return Html5Qrcode;
}

export default function ScanPage() {
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState('');
  const scannerRef = useRef(null);
  const navigate = useNavigate();

  const startScan = async () => {
    setError('');
    setScanning(true);
    try {
      const Html5Qrcode = await loadScanner();
      const scanner = new Html5Qrcode('qr-reader');
      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText) => {
          // QR codes encode a URL like: https://jozoo.co.za/animals/lion-01
          // or just the animal ID: lion-01
          scanner.stop().then(() => {
            setScanning(false);
            const animalId = decodedText.includes('/animals/')
              ? decodedText.split('/animals/')[1].trim()
              : decodedText.trim();
            navigate(`/animals/${animalId}`);
          });
        },
        () => {} // ignore frame decode errors
      );
    } catch (err) {
      setScanning(false);
      if (err.toString().includes('permission')) {
        setError('Camera permission denied. Please allow camera access and try again.');
      } else {
        setError('Could not start camera. Please try again.');
      }
    }
  };

  const stopScan = () => {
    scannerRef.current?.stop().then(() => setScanning(false));
  };

  // Clean up scanner on unmount
  useEffect(() => {
    return () => { scannerRef.current?.stop().catch(() => {}); };
  }, []);

  return (
    <div className="scan-page">
      {!scanning && (
        <>
          <div className="scan-icon">📷</div>
          <h2>Scan an Animal QR Code</h2>
          <p>
            Look for the JoZoo QR code at any animal enclosure.
            Point your camera at the code to instantly see that animal's profile.
          </p>
          {error && (
            <p style={{ color: 'var(--amber-dark)', fontSize: 13, background: '#fff3e0', padding: '10px 14px', borderRadius: 8 }}>
              {error}
            </p>
          )}
          <button className="btn btn-primary" onClick={startScan}>
            📷 Open Camera
          </button>
        </>
      )}

      <div
        id="qr-reader"
        style={{ width: '100%', display: scanning ? 'block' : 'none', borderRadius: 12, overflow: 'hidden' }}
      />

      {scanning && (
        <button className="btn btn-outline" onClick={stopScan} style={{ marginTop: 16 }}>
          Cancel
        </button>
      )}
    </div>
  );
}
