'use client'

import { useState, useRef, useEffect } from 'react'
import {
  Upload,
  Play,
  Pause,
  Volume2,
  FileVideo,
  Languages,
  Wand2,
  Download,
  Settings,
  Mic,
  Music,
  Type,
  Split,
  CheckCircle2,
  Clock,
  Loader2,
  Edit3,
  Save,
  Trash2,
  PlusCircle
} from 'lucide-react'

interface Segment {
  id: string
  start: number
  end: number
  originalText: string
  translatedText: string
  speaker: string
  voiceProfile?: string
}

interface ProcessingStep {
  id: string
  name: string
  status: 'pending' | 'processing' | 'completed' | 'error'
  progress: number
}

export default function Home() {
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [videoUrl, setVideoUrl] = useState<string>('')
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [sourceLanguage, setSourceLanguage] = useState('en')
  const [targetLanguage, setTargetLanguage] = useState('hi')
  const [activeTab, setActiveTab] = useState<'upload' | 'process' | 'edit' | 'preview'>('upload')
  const [segments, setSegments] = useState<Segment[]>([])
  const [selectedSegment, setSelectedSegment] = useState<string | null>(null)
  const [processingSteps, setProcessingSteps] = useState<ProcessingStep[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSubtitles, setShowSubtitles] = useState(true)
  const [subtitleLanguage, setSubtitleLanguage] = useState<'original' | 'translated' | 'both'>('both')

  const videoRef = useRef<HTMLVideoElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'Hindi', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali', flag: '🇧🇩' },
    { code: 'es', name: 'Spanish', flag: '🇪🇸' },
    { code: 'fr', name: 'French', flag: '🇫🇷' },
    { code: 'de', name: 'German', flag: '🇩🇪' },
    { code: 'zh', name: 'Chinese', flag: '🇨🇳' },
    { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
    { code: 'ko', name: 'Korean', flag: '🇰🇷' },
    { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
    { code: 'ru', name: 'Russian', flag: '🇷🇺' },
    { code: 'pt', name: 'Portuguese', flag: '🇧🇷' },
    { code: 'it', name: 'Italian', flag: '🇮🇹' },
    { code: 'ta', name: 'Tamil', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu', flag: '🇮🇳' },
    { code: 'mr', name: 'Marathi', flag: '🇮🇳' },
  ]

  const steps: ProcessingStep[] = [
    { id: 'extract', name: 'Extract Audio', status: 'pending', progress: 0 },
    { id: 'separate', name: 'Separate Audio Tracks', status: 'pending', progress: 0 },
    { id: 'transcribe', name: 'Transcribe Speech', status: 'pending', progress: 0 },
    { id: 'translate', name: 'Translate Text', status: 'pending', progress: 0 },
    { id: 'voice-clone', name: 'Clone Voices', status: 'pending', progress: 0 },
    { id: 'synthesize', name: 'Synthesize Speech', status: 'pending', progress: 0 },
    { id: 'mix', name: 'Mix Audio Tracks', status: 'pending', progress: 0 },
    { id: 'sync', name: 'Sync with Video', status: 'pending', progress: 0 },
  ]

  useEffect(() => {
    if (videoFile) {
      const url = URL.createObjectURL(videoFile)
      setVideoUrl(url)
      return () => URL.revokeObjectURL(url)
    }
  }, [videoFile])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleTimeUpdate = () => setCurrentTime(video.currentTime)
    const handleLoadedMetadata = () => setDuration(video.duration)
    const handleEnded = () => setIsPlaying(false)

    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('ended', handleEnded)

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('ended', handleEnded)
    }
  }, [])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('video/')) {
      setVideoFile(file)
      setActiveTab('process')
    }
  }

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value)
    setVolume(newVolume)
    if (videoRef.current) {
      videoRef.current.volume = newVolume
    }
  }

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value)
    setCurrentTime(time)
    if (videoRef.current) {
      videoRef.current.currentTime = time
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const startProcessing = async () => {
    setIsProcessing(true)
    setProcessingSteps(steps)
    setActiveTab('process')

    // Simulate processing steps
    for (let i = 0; i < steps.length; i++) {
      setProcessingSteps(prev =>
        prev.map((step, idx) =>
          idx === i ? { ...step, status: 'processing' } : step
        )
      )

      // Simulate progress
      for (let progress = 0; progress <= 100; progress += 10) {
        await new Promise(resolve => setTimeout(resolve, 100))
        setProcessingSteps(prev =>
          prev.map((step, idx) =>
            idx === i ? { ...step, progress } : step
          )
        )
      }

      setProcessingSteps(prev =>
        prev.map((step, idx) =>
          idx === i ? { ...step, status: 'completed', progress: 100 } : step
        )
      )

      // After transcription, generate sample segments
      if (steps[i].id === 'transcribe') {
        const sampleSegments: Segment[] = [
          {
            id: '1',
            start: 0.5,
            end: 3.2,
            originalText: 'Welcome to our video presentation.',
            translatedText: 'हमारी वीडियो प्रस्तुति में आपका स्वागत है।',
            speaker: 'Speaker 1',
            voiceProfile: 'voice-1'
          },
          {
            id: '2',
            start: 3.5,
            end: 7.8,
            originalText: 'Today we will discuss advanced techniques.',
            translatedText: 'आज हम उन्नत तकनीकों पर चर्चा करेंगे।',
            speaker: 'Speaker 1',
            voiceProfile: 'voice-1'
          },
          {
            id: '3',
            start: 8.2,
            end: 11.5,
            originalText: 'Let me show you some examples.',
            translatedText: 'मैं आपको कुछ उदाहरण दिखाता हूं।',
            speaker: 'Speaker 2',
            voiceProfile: 'voice-2'
          },
          {
            id: '4',
            start: 12.0,
            end: 15.8,
            originalText: 'This is very important for understanding.',
            translatedText: 'समझने के लिए यह बहुत महत्वपूर्ण है।',
            speaker: 'Speaker 1',
            voiceProfile: 'voice-1'
          }
        ]
        setSegments(sampleSegments)
      }
    }

    setIsProcessing(false)
    setActiveTab('edit')
  }

  const updateSegment = (id: string, field: keyof Segment, value: string) => {
    setSegments(prev =>
      prev.map(seg =>
        seg.id === id ? { ...seg, [field]: value } : seg
      )
    )
  }

  const deleteSegment = (id: string) => {
    setSegments(prev => prev.filter(seg => seg.id !== id))
  }

  const addSegment = () => {
    const newSegment: Segment = {
      id: Date.now().toString(),
      start: currentTime,
      end: currentTime + 3,
      originalText: '',
      translatedText: '',
      speaker: 'Speaker 1',
      voiceProfile: 'voice-1'
    }
    setSegments(prev => [...prev, newSegment].sort((a, b) => a.start - b.start))
  }

  const getCurrentSubtitle = () => {
    const segment = segments.find(seg =>
      currentTime >= seg.start && currentTime <= seg.end
    )
    return segment
  }

  const currentSubtitle = getCurrentSubtitle()

  const exportVideo = () => {
    alert('Video export initiated! In a full implementation, this would:\n\n' +
          '1. Render the final video with dubbed audio\n' +
          '2. Embed subtitles in the selected languages\n' +
          '3. Preserve original background sounds\n' +
          '4. Apply all custom edits\n' +
          '5. Generate downloadable file\n\n' +
          'This is a demo showing the complete workflow.')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-700 bg-gray-900/50 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-lg">
                <Wand2 className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">AI Video Dubbing Studio</h1>
                <p className="text-sm text-gray-400">Professional Multi-Language Dubbing</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('upload')}
                className={`px-4 py-2 rounded-lg transition ${
                  activeTab === 'upload' ? 'bg-blue-600' : 'bg-gray-800 hover:bg-gray-700'
                }`}
              >
                Upload
              </button>
              <button
                onClick={() => setActiveTab('process')}
                className={`px-4 py-2 rounded-lg transition ${
                  activeTab === 'process' ? 'bg-blue-600' : 'bg-gray-800 hover:bg-gray-700'
                }`}
                disabled={!videoFile}
              >
                Process
              </button>
              <button
                onClick={() => setActiveTab('edit')}
                className={`px-4 py-2 rounded-lg transition ${
                  activeTab === 'edit' ? 'bg-blue-600' : 'bg-gray-800 hover:bg-gray-700'
                }`}
                disabled={segments.length === 0}
              >
                Edit
              </button>
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-4 py-2 rounded-lg transition ${
                  activeTab === 'preview' ? 'bg-blue-600' : 'bg-gray-800 hover:bg-gray-700'
                }`}
                disabled={segments.length === 0}
              >
                Preview
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Upload Tab */}
        {activeTab === 'upload' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 backdrop-blur rounded-xl p-8 border border-gray-700">
              <h2 className="text-3xl font-bold mb-6 text-center">Upload Your Video</h2>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-4 border-dashed border-gray-600 rounded-xl p-16 text-center cursor-pointer hover:border-blue-500 transition"
              >
                <Upload className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                <p className="text-xl mb-2">Click to upload or drag and drop</p>
                <p className="text-gray-400">Support: MP4, AVI, MOV, WebM (Max 500MB)</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>

              {videoFile && (
                <div className="mt-6 p-4 bg-gray-700/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileVideo className="w-8 h-8 text-blue-400" />
                    <div>
                      <p className="font-semibold">{videoFile.name}</p>
                      <p className="text-sm text-gray-400">
                        {(videoFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Language Selection */}
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div>
                  <label className="block text-sm font-medium mb-2">Source Language</label>
                  <select
                    value={sourceLanguage}
                    onChange={(e) => setSourceLanguage(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    {languages.map(lang => (
                      <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Target Language</label>
                  <select
                    value={targetLanguage}
                    onChange={(e) => setTargetLanguage(e.target.value)}
                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    {languages.map(lang => (
                      <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {videoFile && (
                <button
                  onClick={startProcessing}
                  className="w-full mt-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <Wand2 className="w-5 h-5" />
                  Start Dubbing Process
                </button>
              )}
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700">
                <Mic className="w-12 h-12 text-blue-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Voice Cloning</h3>
                <p className="text-gray-400">
                  AI-powered voice cloning matches original speaker characteristics
                </p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700">
                <Music className="w-12 h-12 text-purple-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Audio Preservation</h3>
                <p className="text-gray-400">
                  Preserves background music, sound effects, and ambient noise
                </p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700">
                <Type className="w-12 h-12 text-green-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Dual Subtitles</h3>
                <p className="text-gray-400">
                  Generate subtitles in both original and target languages
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Processing Tab */}
        {activeTab === 'process' && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/50 backdrop-blur rounded-xl p-8 border border-gray-700">
              <h2 className="text-3xl font-bold mb-6 text-center">Processing Pipeline</h2>

              <div className="space-y-4">
                {processingSteps.map((step, index) => (
                  <div key={step.id} className="bg-gray-700/50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          step.status === 'completed' ? 'bg-green-600' :
                          step.status === 'processing' ? 'bg-blue-600' :
                          step.status === 'error' ? 'bg-red-600' :
                          'bg-gray-600'
                        }`}>
                          {step.status === 'completed' && <CheckCircle2 className="w-5 h-5" />}
                          {step.status === 'processing' && <Loader2 className="w-5 h-5 animate-spin" />}
                          {step.status === 'pending' && <Clock className="w-5 h-5" />}
                        </div>
                        <span className="font-semibold">{step.name}</span>
                      </div>
                      <span className="text-sm text-gray-400">
                        {step.status === 'completed' ? '100%' :
                         step.status === 'processing' ? `${step.progress}%` :
                         'Pending'}
                      </span>
                    </div>
                    {step.status === 'processing' && (
                      <div className="w-full bg-gray-600 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${step.progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {!isProcessing && processingSteps.every(s => s.status === 'completed') && (
                <div className="mt-6 p-4 bg-green-900/30 border border-green-600 rounded-lg">
                  <p className="text-center text-green-400 font-semibold">
                    ✓ Processing Complete! Ready for editing.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Edit Tab */}
        {activeTab === 'edit' && (
          <div className="max-w-6xl mx-auto">
            <div className="bg-gray-800/50 backdrop-blur rounded-xl p-8 border border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold">Edit Segments</h2>
                <button
                  onClick={addSegment}
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg flex items-center gap-2"
                >
                  <PlusCircle className="w-5 h-5" />
                  Add Segment
                </button>
              </div>

              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                {segments.map((segment) => (
                  <div
                    key={segment.id}
                    className={`subtitle-item ${selectedSegment === segment.id ? 'active' : ''}`}
                    onClick={() => setSelectedSegment(segment.id)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-600 px-3 py-1 rounded text-sm font-mono">
                          {formatTime(segment.start)} - {formatTime(segment.end)}
                        </div>
                        <div className="bg-purple-600 px-3 py-1 rounded text-sm">
                          {segment.speaker}
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteSegment(segment.id)
                        }}
                        className="text-red-400 hover:text-red-300"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Original Text</label>
                        <textarea
                          value={segment.originalText}
                          onChange={(e) => updateSegment(segment.id, 'originalText', e.target.value)}
                          className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                          rows={2}
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Translated Text</label>
                        <textarea
                          value={segment.translatedText}
                          onChange={(e) => updateSegment(segment.id, 'translatedText', e.target.value)}
                          className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                          rows={2}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-3 mt-3">
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Start Time (s)</label>
                        <input
                          type="number"
                          value={segment.start}
                          onChange={(e) => updateSegment(segment.id, 'start', e.target.value)}
                          step="0.1"
                          className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">End Time (s)</label>
                        <input
                          type="number"
                          value={segment.end}
                          onChange={(e) => updateSegment(segment.id, 'end', e.target.value)}
                          step="0.1"
                          className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Speaker</label>
                        <input
                          type="text"
                          value={segment.speaker}
                          onChange={(e) => updateSegment(segment.id, 'speaker', e.target.value)}
                          className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-between">
                <button
                  onClick={() => setActiveTab('process')}
                  className="bg-gray-700 hover:bg-gray-600 px-6 py-3 rounded-lg"
                >
                  Back to Process
                </button>
                <button
                  onClick={() => setActiveTab('preview')}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-6 py-3 rounded-lg flex items-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  Preview Result
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Preview Tab */}
        {activeTab === 'preview' && (
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Video Player */}
              <div className="lg:col-span-2">
                <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700">
                  <h2 className="text-2xl font-bold mb-4">Preview</h2>

                  <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
                    {videoUrl && (
                      <>
                        <video
                          ref={videoRef}
                          src={videoUrl}
                          className="w-full h-full"
                        />

                        {/* Subtitles Overlay */}
                        {showSubtitles && currentSubtitle && (
                          <div className="absolute bottom-16 left-0 right-0 px-4">
                            <div className="bg-black/80 backdrop-blur rounded-lg p-4 max-w-3xl mx-auto">
                              {(subtitleLanguage === 'original' || subtitleLanguage === 'both') && (
                                <p className="text-center text-lg text-yellow-400 font-semibold">
                                  {currentSubtitle.originalText}
                                </p>
                              )}
                              {(subtitleLanguage === 'translated' || subtitleLanguage === 'both') && (
                                <p className="text-center text-lg text-white font-semibold mt-1">
                                  {currentSubtitle.translatedText}
                                </p>
                              )}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </div>

                  {/* Video Controls */}
                  <div className="mt-4 space-y-3">
                    <input
                      type="range"
                      min="0"
                      max={duration || 100}
                      value={currentTime}
                      onChange={handleSeek}
                      className="w-full"
                    />

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={togglePlayPause}
                          className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg"
                        >
                          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                        </button>

                        <span className="text-sm font-mono">
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Volume2 className="w-5 h-5" />
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.1"
                          value={volume}
                          onChange={handleVolumeChange}
                          className="w-24"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline View */}
                <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700 mt-6">
                  <h3 className="text-xl font-bold mb-4">Timeline</h3>
                  <div className="relative bg-gray-700 rounded-lg h-24 overflow-x-auto">
                    {segments.map((segment) => {
                      const startPercent = (segment.start / duration) * 100
                      const widthPercent = ((segment.end - segment.start) / duration) * 100

                      return (
                        <div
                          key={segment.id}
                          className="timeline-segment"
                          style={{
                            left: `${startPercent}%`,
                            width: `${widthPercent}%`,
                            background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                          }}
                          title={segment.originalText}
                        >
                          <div className="px-2 py-1 text-xs truncate">
                            {segment.speaker}
                          </div>
                        </div>
                      )
                    })}

                    {/* Current time indicator */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-red-500"
                      style={{ left: `${(currentTime / duration) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Settings Panel */}
              <div className="space-y-6">
                <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Settings
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={showSubtitles}
                          onChange={(e) => setShowSubtitles(e.target.checked)}
                          className="w-4 h-4"
                        />
                        <span>Show Subtitles</span>
                      </label>
                    </div>

                    {showSubtitles && (
                      <div>
                        <label className="block text-sm font-medium mb-2">Subtitle Display</label>
                        <select
                          value={subtitleLanguage}
                          onChange={(e) => setSubtitleLanguage(e.target.value as any)}
                          className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                        >
                          <option value="original">Original Only</option>
                          <option value="translated">Translated Only</option>
                          <option value="both">Both Languages</option>
                        </select>
                      </div>
                    )}

                    <div>
                      <label className="block text-sm font-medium mb-2">Audio Mix</label>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Dubbed Voice</span>
                          <span>100%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          defaultValue="100"
                          className="w-full"
                        />

                        <div className="flex justify-between text-sm">
                          <span>Background Audio</span>
                          <span>80%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          defaultValue="80"
                          className="w-full"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700">
                  <h3 className="text-xl font-bold mb-4">Export Options</h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Video Quality</label>
                      <select className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2">
                        <option>1080p (Full HD)</option>
                        <option>720p (HD)</option>
                        <option>480p (SD)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Format</label>
                      <select className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2">
                        <option>MP4 (H.264)</option>
                        <option>WebM</option>
                        <option>AVI</option>
                      </select>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-sm">Embed Subtitles</span>
                      </label>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" defaultChecked className="w-4 h-4" />
                        <span className="text-sm">Include Original Audio Track</span>
                      </label>
                    </div>

                    <button
                      onClick={exportVideo}
                      className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2 mt-6"
                    >
                      <Download className="w-5 h-5" />
                      Export Dubbed Video
                    </button>
                  </div>
                </div>

                <div className="bg-gray-800/50 backdrop-blur rounded-xl p-6 border border-gray-700">
                  <h3 className="text-xl font-bold mb-4">Processing Info</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Segments:</span>
                      <span className="font-semibold">{segments.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Source:</span>
                      <span className="font-semibold">
                        {languages.find(l => l.code === sourceLanguage)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Target:</span>
                      <span className="font-semibold">
                        {languages.find(l => l.code === targetLanguage)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Duration:</span>
                      <span className="font-semibold">{formatTime(duration)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-700 bg-gray-900/50 backdrop-blur mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-gray-400 text-sm">
            <p>AI Video Dubbing Studio - Advanced Multi-Language Video Dubbing with Voice Cloning</p>
            <p className="mt-2">Features: Real-time voice cloning • Background audio preservation • Multi-language support • Editable segments • Dual subtitles</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
