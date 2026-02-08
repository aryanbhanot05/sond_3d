// [MOCK] - This file uses simulated data and local state.

'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Upload, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useAudio } from '@/hooks/use-audio'
import { generateTicketCode } from '@/lib/mock-data'
import type { Event } from '@/lib/mock-data'
import QRCode from 'qrcode'
import Image from 'next/image'

// 🔄 SUPABASE_INTEGRATION_POINT: Replace mock file upload
// Future: Upload to Supabase Storage
// const { data, error } = await supabase.storage
//   .from('payment-screenshots')
//   .upload(`${userId}/${bookingId}.jpg`, file)

type BookingModalProps = {
  event: Event | null
  isOpen: boolean
  onClose: () => void
  onSuccess: (ticketCode: string) => void
}

export function BookingModal({ event, isOpen, onClose, onSuccess }: BookingModalProps) {
  const [step, setStep] = useState(1)
  const [screenshot, setScreenshot] = useState<string | null>(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('')
  const [ticketCode, setTicketCode] = useState('')
  const { playClick, playSuccess } = useAudio()

  // Generate QR code when reaching step 2
  useState(() => {
    if (step === 2 && event) {
      const paymentData = `PAY:$${event.price}:Account#123-456-789`
      QRCode.toDataURL(paymentData, { width: 200 }).then(setQrCodeUrl)
    }
  })

  const handleClose = () => {
    playClick()
    setStep(1)
    setScreenshot(null)
    setUploadProgress(0)
    setIsUploading(false)
    setTicketCode('')
    onClose()
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file
    if (file.size > 5 * 1024 * 1024) {
      alert('File must be under 5MB')
      return
    }

    if (!['image/png', 'image/jpeg', 'image/jpg'].includes(file.type)) {
      alert('Only PNG and JPG files allowed')
      return
    }

    // Simulate upload with progress
    setIsUploading(true)
    setUploadProgress(0)

    const reader = new FileReader()
    reader.onload = async () => {
      // Simulate upload progress
      for (let i = 0; i <= 100; i += 10) {
        setUploadProgress(i)
        await new Promise(resolve => setTimeout(resolve, 200))
      }

      setScreenshot(reader.result as string)
      setIsUploading(false)
      playSuccess()
    }

    reader.readAsDataURL(file)
  }

  const handleSubmitBooking = async () => {
    playClick()

    // Generate ticket code
    const code = generateTicketCode()
    setTicketCode(code)

    // Simulate booking creation (800ms delay)
    await new Promise(resolve => setTimeout(resolve, 800))

    // Move to success step
    setStep(4)
    playSuccess()
  }

  const handleFinish = () => {
    onSuccess(ticketCode)
    handleClose()
  }

  if (!event) return null

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-midnight-light border-white/20 max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
        <div className="relative">
          {/* Close button */}
          <button
            onClick={handleClose}
            className="absolute top-0 right-0 p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-white/70" />
          </button>

          {/* Step indicator */}
          <div className="flex items-center justify-center gap-2 mb-6">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`w-2 h-2 rounded-full ${
                  s === step ? 'bg-accent-pink' : s < step ? 'bg-accent-pink/50' : 'bg-white/20'
                }`}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Venue Confirmation */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-bold mb-4">{event.title}</h2>
                <div className="space-y-3 text-white/70 mb-6">
                  <p><span className="font-semibold text-white">Date:</span> {new Date(event.date).toLocaleDateString()}</p>
                  <p><span className="font-semibold text-white">Venue:</span> {event.venue}</p>
                  <p><span className="font-semibold text-white">Price:</span> ${event.price.toFixed(2)}</p>
                  <p className="text-sm">{event.description}</p>
                </div>
                <Button
                  onClick={() => { playClick(); setStep(2); }}
                  className="w-full bg-gradient-to-r from-accent-pink to-accent-pink-light hover:opacity-90"
                >
                  Continue to Payment <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
            )}

            {/* Step 2: QR Code Display */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-bold mb-4">Payment</h2>
                <div className="glass rounded-xl p-6 mb-6 text-center">
                  {qrCodeUrl && (
                    <Image src={qrCodeUrl} alt="Payment QR Code" width={200} height={200} className="mx-auto mb-4" />
                  )}
                  <p className="text-xl font-bold mb-2">Scan to pay ${event.price.toFixed(2)}</p>
                  <p className="text-white/60 text-sm">Bank Account: 123-456-789</p>
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() => { playClick(); setStep(1); }}
                    variant="outline"
                    className="border-white/20 hover:bg-white/10"
                  >
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back
                  </Button>
                  <Button
                    onClick={() => { playClick(); setStep(3); }}
                    className="flex-1 bg-gradient-to-r from-accent-pink to-accent-pink-light hover:opacity-90"
                  >
                    Upload Payment Proof <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: File Upload */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-bold mb-4">Upload Payment Proof</h2>

                {!screenshot && (
                  <div className="border-2 border-dashed border-white/20 rounded-xl p-12 text-center mb-6 hover:border-accent-pink/50 transition-colors">
                    <Upload className="w-12 h-12 text-white/50 mx-auto mb-4" />
                    <p className="text-white/70 mb-2">Drag and drop or click to upload</p>
                    <p className="text-white/50 text-sm mb-4">PNG, JPG (max 5MB)</p>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/jpg"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload">
                      <Button asChild className="bg-white/10 hover:bg-white/20">
                        <span>Choose File</span>
                      </Button>
                    </label>
                  </div>
                )}

                {isUploading && (
                  <div className="mb-6">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-white/70">Uploading...</span>
                      <span className="text-accent-pink">{uploadProgress}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-accent-pink to-accent-pink-light"
                        initial={{ width: 0 }}
                        animate={{ width: `${uploadProgress}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                )}

                {screenshot && !isUploading && (
                  <div className="mb-6">
                    <div className="glass rounded-xl p-4 mb-4">
                      <Image src={screenshot} alt="Payment screenshot" width={400} height={300} className="w-full rounded-lg" />
                    </div>
                    <div className="flex items-center gap-2 text-green-400">
                      <CheckCircle2 className="w-5 h-5" />
                      <span>Payment proof uploaded</span>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    onClick={() => { playClick(); setStep(2); }}
                    variant="outline"
                    className="border-white/20 hover:bg-white/10"
                  >
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back
                  </Button>
                  <Button
                    onClick={handleSubmitBooking}
                    disabled={!screenshot || isUploading}
                    className="flex-1 bg-gradient-to-r from-accent-pink to-accent-pink-light hover:opacity-90 disabled:opacity-50"
                  >
                    Submit Booking
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 4: Success */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                >
                  <CheckCircle2 className="w-20 h-20 text-green-400 mx-auto mb-6" />
                </motion.div>
                <h2 className="text-3xl font-bold mb-4">Booking Submitted!</h2>
                <div className="glass rounded-xl p-6 mb-6">
                  <p className="text-white/70 mb-2">Ticket Code:</p>
                  <p className="text-2xl font-bold font-mono text-accent-pink mb-4">{ticketCode}</p>
                  <p className="text-sm text-white/60">Status: Pending Approval</p>
                </div>
                <p className="text-white/70 mb-6">
                  Your payment proof has been submitted. You'll be notified once an admin approves your booking.
                </p>
                <div className="flex gap-3">
                  <Button
                    onClick={handleFinish}
                    variant="outline"
                    className="flex-1 border-white/20 hover:bg-white/10"
                  >
                    Close
                  </Button>
                  <Button
                    onClick={() => { window.location.href = '/tickets'; }}
                    className="flex-1 bg-gradient-to-r from-accent-pink to-accent-pink-light hover:opacity-90"
                  >
                    View My Tickets
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  )
}
