"use client";
import { useState, useRef } from "react";
import Whiteboard from "./components/whiteboard";
import Controls from "./components/Controls";
import AIOverlay from "./components/AIOverlay";

import { buildPrompt } from "./lib/prompt";
export default function Home() {
  const [showWhiteboard, setShowWhiteboard] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [aiImage,setAiImage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const editorRef = useRef<any>(null);

  const handleMount = (editor: any) => {
    editorRef.current = editor;
  }

  const handleFix = async () => {
    if (!editorRef.current) return
    
    try {
      setIsLoading(true)
      setError('')
      setShowControls(false)
      
      const shapes = editorRef.current.getCurrentPageShapes()
      
      if (shapes.length === 0) {
        setError('Please draw something first!')
        setIsLoading(false)
        return
      }

      const shapeIds = shapes.map((s: any) => s.id)
      const svg = await editorRef.current.getSvgString(shapeIds)
      
      const svgBlob = new Blob([svg.svg], { type: 'image/svg+xml' })
      const base64 = await blobToBase64(svgBlob)

      console.log("Sending request to AI...")
      
      const res = await fetch('/api/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image_data: base64,
          prompt: buildPrompt('car')
        })
      })

      const data = await res.json()
      console.log("AI Response:", data)
      
      if (data.error) {
        setError(data.error)
      } else if (data.image_data) {
        // Convert base64 to data URL if needed
        const imageUrl = data.image_data.startsWith('data:') 
          ? data.image_data 
          : `data:image/png;base64,${data.image_data}`
        setAiImage(imageUrl)
      } else {
        setError('No image generated')
      }
    } catch (err) {
      console.error('Error:', err)
      setError(String(err))
    } finally {
      setIsLoading(false)
    }
  }


  if (showWhiteboard) {
    return (<>
      <Whiteboard onMount={handleMount} />

      {aiImage && <AIOverlay image={aiImage} />}
      
      {isLoading && (
        <div className="absolute inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg p-6 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
            <p className="text-lg font-semibold">Generating AI image...</p>
            <p className="text-sm text-gray-600 mt-2">This may take up to 60 seconds</p>
          </div>
        </div>
      )}
      
      {error && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-50 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg">
          <p className="font-semibold">Error: {error}</p>
          <button onClick={() => setError('')} className="underline text-sm mt-1">Dismiss</button>
        </div>
      )}
      
      <button 
        onClick={() => setShowControls(!showControls)}
        className="absolute top-4 right-4 z-50 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
      >
        {showControls ? 'Hide Controls' : 'Show Controls'}
      </button>
      {showControls && <Controls onFix={handleFix} />}
    </>
    )
  }
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="text-center space-y-8 p-8">
        <h1 className="text-6xl font-bold text-gray-900">
          Sketch2Reality
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          Transform your sketches into reality with AI-powered whiteboard
        </p>
        <button
          onClick={() => setShowWhiteboard(true)}
          className="px-8 py-4 bg-indigo-600 text-white text-lg font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
        >
          Launch Whiteboard
        </button>
      </div>
    </div>
  );
}
function blobToBase64(blob: Blob) {
  return new Promise<string>((resolve) => {
    const reader = new FileReader()
    reader.onloadend = () => resolve(reader.result as string)
    reader.readAsDataURL(blob)
  })
}