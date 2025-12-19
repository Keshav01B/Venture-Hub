import { Loader2Icon, Upload, X } from "lucide-react"
import React, { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom"
import toast from "react-hot-toast"

const ManageListing = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const { userListings = [] } = useSelector((state) => state.listing || {})

  const [loadingListing, setLoadingListing] = useState(false)
  const [isEditing, setIsEditing] = useState(false)

  const [formData, setFormData] = useState({
    title: '',
    platform: '',
    username: '',
    followers_count: '',
    engagement_rate: '',
    monthly_views: '',
    niche: '',
    price: '',
    description: '',
    verified: false,
    monetized: false,
    country: '',
    age_range: '',
    images: [],
  })

  const platforms = [
    'youtube','instagram','tiktok','facebook','twitter',
    'linkedin','pinterest','snapchat','twitch','discord'
  ]

  const niches = [
    'lifestyle','fitness','food','travel','tech','gaming',
    'fashion','beauty','business','entertainment','music',
    'art','sports','health','finance','other'
  ]

  const ageRanges = [
    '13-17 years','18-24 years','25-34 years',
    '35-44 years','45-54 years','55+ years','Mixed ages'
  ]

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleImageUpload = (event) => {
    const files = Array.from(event.target.files)
    if (!files.length) return
    if (files.length + formData.images.length > 5) {
      return toast.error("You can add up to 5 images")
    }
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, ...files]
    }))
  }

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }

  useEffect(() => {
    if (!id) return

    setIsEditing(true)
    setLoadingListing(true)

    const listing = userListings.find((item) => item.id === id)

    if (listing) {
      setFormData(listing)
      setLoadingListing(false)
    } else {
      toast.error("Listing not found")
      navigate("/my-listings")
    }
  }, [id, userListings, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
  }

  if (loadingListing) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2Icon className="size-7 animate-spin text-indigo-600" />
      </div>
    )
  }

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            {isEditing ? "Edit Listing" : "List Your Account"}
          </h1>
          <p className="text-gray-600 mt-2">
            {isEditing
              ? "Update your existing account listing"
              : "Create a mock listing to display your account info"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 bg-white p-6 sm:p-8 rounded-xl border">
          {/* Basic Info */}
          <Section title="Basic information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="Listing Title *"
                value={formData.title}
                placeholder="Premium Travel Instagram Account"
                onChange={(v) => handleInputChange('title', v)}
                required
              />

              <SelectField
                label="Platform *"
                options={platforms}
                value={formData.platform}
                onChange={(v) => handleInputChange('platform', v)}
                required
              />

              <InputField
                label="Username / Handle *"
                value={formData.username}
                placeholder="@travelwithme"
                onChange={(v) => handleInputChange('username', v)}
                required
              />

              <SelectField
                label="Niche / Category *"
                options={niches}
                value={formData.niche}
                onChange={(v) => handleInputChange('niche', v)}
                required
              />
            </div>
          </Section>

          {/* Metrics */}
          <Section title="Account Metrics">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <InputField
                label="Followers Count *"
                type="number"
                min={0}
                value={formData.followers_count}
                onChange={(v) => handleInputChange('followers_count', v)}
                required
              />

              <InputField
                label="Engagement Rate (%)"
                type="number"
                min={0}
                max={100}
                value={formData.engagement_rate}
                onChange={(v) => handleInputChange('engagement_rate', v)}
                required
              />

              <InputField
                label="Monthly Views"
                type="number"
                min={0}
                value={formData.monthly_views}
                onChange={(v) => handleInputChange('monthly_views', v)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <InputField
                label="Primary Audience Country"
                value={formData.country}
                placeholder="United States"
                onChange={(v) => handleInputChange('country', v)}
              />

              <SelectField
                label="Primary Audience Age Range"
                options={ageRanges}
                value={formData.age_range}
                onChange={(v) => handleInputChange('age_range', v)}
              />
            </div>

            <div className="space-y-3 mt-6">
              <CheckboxField
                label="Account is verified"
                checked={formData.verified}
                onChange={(v) => handleInputChange('verified', v)}
              />
              <CheckboxField
                label="Account is monetized"
                checked={formData.monetized}
                onChange={(v) => handleInputChange('monetized', v)}
              />
            </div>
          </Section>

          {/* Pricing */}
          <Section title="Pricing & Description">
            <InputField
              label="Asking Price (USD)"
              type="number"
              min={0}
              value={formData.price}
              onChange={(v) => handleInputChange('price', v)}
              required
            />

            <TextareaField
              label="Description *"
              value={formData.description}
              onChange={(v) => handleInputChange('description', v)}
              required
            />
          </Section>

          {/* Images */}
          <Section title="Screenshots & Proof">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <input
                type="file"
                id="images"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <label htmlFor="images" className="cursor-pointer text-indigo-600">
                Choose files
              </label>
            </div>

            {formData.images.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                {formData.images.map((img, index) => (
                  <div key={index} className="relative">
                    <img
                      src={typeof img === 'string' ? img : URL.createObjectURL(img)}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1"
                    >
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </Section>

          <div className="flex justify-end gap-3 text-sm">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              {isEditing ? 'Update Listing' : 'Create Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

/* ---------- Common Components ---------- */

const Section = ({ title, children }) => (
  <div className="bg-white rounded-lg border p-6 space-y-6">
    <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
    {children}
  </div>
)

const InputField = ({ label, value, onChange, placeholder, type='text', required=false, min, max }) => (
  <div>
    <label className="block text-sm font-medium mb-2">{label}</label>
    <input
      type={type}
      min={min}
      max={max}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-1.5 border rounded-md"
      required={required}
    />
  </div>
)

const SelectField = ({ label, options, value, onChange, required=false }) => (
  <div>
    <label className="block text-sm font-medium mb-2">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-1.5 border rounded-md"
      required={required}
    >
      <option value="">Select...</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  </div>
)

const CheckboxField = ({ label, checked, onChange }) => (
  <label className="flex items-center gap-2">
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    <span className="text-sm">{label}</span>
  </label>
)

const TextareaField = ({ label, value, onChange, required=false }) => (
  <div>
    <label className="block text-sm font-medium mb-2">{label}</label>
    <textarea
      rows={5}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-1.5 border rounded-md"
      required={required}
    />
  </div>
)

export default ManageListing
