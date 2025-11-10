'use client'

import { useState } from 'react'
import Scene3D from './components/Scene3D'

export default function Home() {
  const [imageUrl, setImageUrl] = useState<string>('')
  const [animationType, setAnimationType] = useState<string>('rotate')
  const [isRecording, setIsRecording] = useState(false)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setImageUrl(url)
    }
  }

  return (
    <main style={{
      minHeight: '100vh',
      padding: '2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '2rem'
    }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '1rem'
      }}>
        <h1 style={{
          fontSize: '3rem',
          fontWeight: 'bold',
          marginBottom: '0.5rem',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          3D Video Maker
        </h1>
        <p style={{
          fontSize: '1.2rem',
          opacity: 0.9
        }}>
          Transform your images into stunning 3D animated videos
        </p>
      </div>

      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '1rem',
        padding: '2rem',
        maxWidth: '800px',
        width: '100%',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem'
        }}>
          <div>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontWeight: '600',
              fontSize: '1.1rem'
            }}>
              Upload Image
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              style={{
                width: '100%',
                padding: '0.75rem',
                background: 'rgba(255, 255, 255, 0.9)',
                border: 'none',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                color: '#333'
              }}
            />
          </div>

          <div>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              fontWeight: '600',
              fontSize: '1.1rem'
            }}>
              Animation Style
            </label>
            <select
              value={animationType}
              onChange={(e) => setAnimationType(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                background: 'rgba(255, 255, 255, 0.9)',
                border: 'none',
                borderRadius: '0.5rem',
                cursor: 'pointer',
                fontSize: '1rem',
                color: '#333'
              }}
            >
              <option value="rotate">Rotating 3D</option>
              <option value="wave">Wave Effect</option>
              <option value="zoom">Zoom Pulse</option>
              <option value="float">Floating</option>
              <option value="flip">Flip & Spin</option>
            </select>
          </div>

          {imageUrl && (
            <div style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap'
            }}>
              <button
                onClick={() => setIsRecording(!isRecording)}
                style={{
                  flex: 1,
                  padding: '1rem 2rem',
                  background: isRecording ? '#ef4444' : '#10b981',
                  border: 'none',
                  borderRadius: '0.5rem',
                  color: 'white',
                  fontSize: '1.1rem',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                  transition: 'transform 0.2s',
                  minWidth: '150px'
                }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                {isRecording ? '⏹ Stop Recording' : '⏺ Start Recording'}
              </button>
            </div>
          )}
        </div>
      </div>

      {imageUrl && (
        <div style={{
          width: '100%',
          maxWidth: '800px',
          height: '600px',
          background: 'rgba(0, 0, 0, 0.3)',
          borderRadius: '1rem',
          overflow: 'hidden',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
        }}>
          <Scene3D
            imageUrl={imageUrl}
            animationType={animationType}
            isRecording={isRecording}
            onRecordingComplete={(blob) => {
              const url = URL.createObjectURL(blob)
              const a = document.createElement('a')
              a.href = url
              a.download = '3d-video.webm'
              a.click()
              setIsRecording(false)
            }}
          />
        </div>
      )}

      {!imageUrl && (
        <div style={{
          width: '100%',
          maxWidth: '800px',
          height: '400px',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '1rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.5rem',
          color: 'rgba(255, 255, 255, 0.6)',
          border: '2px dashed rgba(255, 255, 255, 0.3)'
        }}>
          Upload an image to get started
        </div>
      )}

      <div style={{
        textAlign: 'center',
        maxWidth: '600px',
        opacity: 0.8,
        fontSize: '0.9rem'
      }}>
        <p>💡 Tip: Upload your image, choose an animation style, and click record to create your video!</p>
      </div>
    </main>
  )
}
