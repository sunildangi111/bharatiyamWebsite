"use client"

import { useEffect, useState } from "react"
import { supabase } from "../supabase/supabaseClient"
import { useNavigate } from "react-router-dom"
import { PlusCircle, Loader2, LogOut, Pencil, Trash2 } from "lucide-react"

export const AdminDashboard = () => {
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    description: "",
    type: "",
    category: "",
    image_url: "",
    banner_url: "",
    iframe_url: "",
    dept_or_club: "Department",
    dept_or_club_name: "",
  })

  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState(null)
  const [editing, setEditing] = useState(null)
  const [logoFile, setLogoFile] = useState(null)
  const [bannerFile, setBannerFile] = useState(null)

  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    if (!token) {
      navigate("/admin")
    }

    const handleBackButton = () => {
      localStorage.removeItem("authToken")
      navigate("/admin")
    }

    window.addEventListener("popstate", handleBackButton)
    return () => window.removeEventListener("popstate", handleBackButton)
  }, [navigate])

  const fetchEvents = async () => {
    const { data, error } = await supabase.from("events1").select("*").order("date", { ascending: true })
    if (error) {
      setError("Error fetching events")
      console.error(error)
    } else {
      setEvents(data)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleFileChange = (e) => {
    if (e.target.name === "logo") {
      setLogoFile(e.target.files[0])
    } else if (e.target.name === "banner") {
      setBannerFile(e.target.files[0])
    }
  }

  const uploadFileToStorage = async (file, folder) => {
    if (!file) {
      console.log(`${folder} file is missing.`)
      return null
    }

    try {
      const fileExt = file.name.split(".").pop()
      const fileName = `${folder}/${Date.now()}.${fileExt}`
      const { data, error } = await supabase.storage.from("event-images").upload(fileName, file)

      if (error) {
        console.error("Error uploading file:", error)
        return null
      }

      console.log("File uploaded successfully:", data)

      const { data: publicUrlData, error: urlError } = supabase.storage.from("event-images").getPublicUrl(fileName)

      if (urlError) {
        console.error("Error generating public URL:", urlError)
        return null
      }

      const publicURL = publicUrlData.publicUrl
      console.log("Generated public URL:", publicURL)
      return publicURL
    } catch (err) {
      console.error("Unexpected error during file upload:", err)
      return null
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.title || !formData.date || !formData.location) {
      setError("Please fill out all required fields")
      return
    }

    setLoading(true)
    setError(null)
    setSuccess(false)

    let image_url = formData.image_url
    let banner_url = formData.banner_url

    if (logoFile) {
      image_url = await uploadFileToStorage(logoFile, "logos")
      console.log("Logo URL:", image_url)
    }

    if (bannerFile) {
      banner_url = await uploadFileToStorage(bannerFile, "banners")
      console.log("Banner URL:", banner_url)
    }

    if (!image_url || !banner_url) {
      setError("Error uploading logo or banner. Please try again.")
      setLoading(false)
      return
    }

    const eventData = {
      title: formData.title,
      date: formData.date,
      time: formData.time,
      location: formData.location,
      description: formData.description,
      type: formData.type,
      category:formData.category,
      image_url,
      banner_url,
      iframe_url: formData.iframe_url,
      events: formData.dept_or_club.toLowerCase(),
      [formData.dept_or_club.toLowerCase()]: formData.dept_or_club_name,
    }

    if (editing) {
      const { error } = await supabase.from("events1").update(eventData).eq("id", editing.id)

      if (error) {
        setError("Error updating event")
        console.error(error)
      } else {
        setSuccess(true)
        fetchEvents()
        setEditing(null)
        resetFormData()
      }
    } else {
      const { error } = await supabase.from("events1").insert([eventData])

      if (error) {
        setError("Error creating event")
        console.error(error)
      } else {
        setSuccess(true)
        fetchEvents()
        resetFormData()
      }
    }
    setLoading(false)
  }

  const resetFormData = () => {
    setFormData({
      title: "",
      date: "",
      time: "",
      location: "",
      description: "",
      type: "",
      category: "",
      image_url: "",
      banner_url: "",
      iframe_url: "",
      dept_or_club: "Department",
      dept_or_club_name: "",
    })
    setLogoFile(null)
    setBannerFile(null)
  }

  const handleDelete = async (id) => {
    const { error } = await supabase.from("events1").delete().eq("id", id)
    if (error) {
      setError("Error deleting event")
      console.error(error)
    } else {
      fetchEvents()
    }
  }

  const handleEdit = (event) => {
    setEditing(event)
    setFormData({
      title: event.title,
      date: event.date,
      time: event.time,
      location: event.location,
      type: event.type,
      category: event.category,
      description: event.description || "",
      image_url: event.image_url || "",
      banner_url: event.banner_url || "",
      iframe_url: event.iframe_url || "",
      dept_or_club: event.events === "dept" ? "Department" : "Club",
      dept_or_club_name: event.department || event.club || "",
    })
  }

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    navigate("/admin")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8 mt-20">
          <h1 className="text-3xl font-bold text-gray-900">Event Management</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-6">{editing ? "Edit Event" : "Create New Event"}</h2>

          {error && <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-600 rounded-md">{error}</div>}

          {success && (
            <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-600 rounded-md">
              Event {editing ? "updated" : "created"} successfully!
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Time *</label>
              <input
                type="text"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event TYPE</label>
              <textarea
                name="description"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Event Category </label>
              <textarea
                name="description"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Logo</label>
              <input
                type="file"
                name="logo"
                onChange={handleFileChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Upload Banner</label>
              <input
                type="file"
                name="banner"
                onChange={handleFileChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Iframe Link URL</label>
              <input
                type="url"
                name="iframe_url"
                value={formData.iframe_url}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Department/Club *</label>
              <div className="flex gap-4">
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    name="dept_or_club"
                    value="Department"
                    checked={formData.dept_or_club === "Department"}
                    onChange={(e) => {
                      handleChange(e)
                      setFormData((prev) => ({ ...prev, dept_or_club_name: "" }))
                    }}
                    className="form-radio"
                  />
                  <span className="ml-2">Department</span>
                </label>
                <label className="inline-flex items-center">
                  <input
                    type="radio"
                    name="dept_or_club"
                    value="Club"
                    checked={formData.dept_or_club === "Club"}
                    onChange={(e) => {
                      handleChange(e)
                      setFormData((prev) => ({ ...prev, dept_or_club_name: "" }))
                    }}
                    className="form-radio"
                  />
                  <span className="ml-2">Club</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">{formData.dept_or_club} Name *</label>
              <input
                type="text"
                name="dept_or_club_name"
                value={formData.dept_or_club_name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div className="col-span-1 md:col-span-2 flex justify-end">
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                disabled={loading}
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <PlusCircle className="w-5 h-5" />}
                {editing ? "Update Event" : "Create Event"}
              </button>
            </div>
          </form>
        </div>

        <h2 className="text-2xl font-semibold mb-4">Existing Events</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-lg shadow-md p-4">
              <h3 className="text-lg font-semibold">{event.title}</h3>
              <p className="text-sm text-gray-600">Date: {new Date(event.date).toLocaleDateString()}</p>
              <p className="text-sm text-gray-600">Location: {event.location}</p>
              <p className="text-sm text-gray-600">Time: {event.time}</p>
              {event.department && <p className="text-sm text-gray-600">Department: {event.department}</p>}
              {event.club && <p className="text-sm text-gray-600">Club: {event.club}</p>}
              <div className="flex justify-end gap-2 mt-4">
                <button
                  onClick={() => handleEdit(event)}
                  className="px-3 py-1 text-sm text-white bg-yellow-500 rounded-lg hover:bg-yellow-600"
                >
                  <Pencil className="w-4 h-4 inline-block" /> Edit
                </button>
                <button
                  onClick={() => handleDelete(event.id)}
                  className="px-3 py-1 text-sm text-white bg-red-600 rounded-lg hover:bg-red-700"
                >
                  <Trash2 className="w-4 h-4 inline-block" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}