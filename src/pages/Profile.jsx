import React, { useEffect, useState } from "react"
import { Link } from "react-router"
import {
  Briefcase,
  Cake,
  GraduationCap,
  Heart,
  Lock,
  Mail,
  MapPin,
  MoreHorizontal,
  Pencil,
  Phone,
} from "lucide-react"
import { useAuth } from "../contex/AuthContext"

const EMPTY_DETAILS = {
  location: "",
  birthday: "",
  relationship: "",
  workTitle: "",
  workDuration: "",
  education: "",
}

const Profile = () => {
  const { loading, user } = useAuth()
  const [imgError, setImgError] = useState(false)
  const [showMore, setShowMore] = useState(false)
  const [editingSection, setEditingSection] = useState(null)
  const [details, setDetails] = useState(EMPTY_DETAILS)
  const [draft, setDraft] = useState(EMPTY_DETAILS)

  useEffect(() => {
    setImgError(false)
  }, [user?.image])

  useEffect(() => {
    if (!user?._id) return
    try {
      const saved = localStorage.getItem(`profile_details_${user._id}`)
      if (saved) {
        const parsed = JSON.parse(saved)
        const merged = { ...EMPTY_DETAILS, ...parsed }
        setDetails(merged)
        setDraft(merged)
      } else {
        setDetails(EMPTY_DETAILS)
        setDraft(EMPTY_DETAILS)
      }
    } catch {
      setDetails(EMPTY_DETAILS)
      setDraft(EMPTY_DETAILS)
    }
  }, [user?._id])

  if (loading) {
    return <p className="p-6 text-center text-slate-600">Loading profile...</p>
  }

  if (!user) {
    return (
      <p className="p-6 text-center text-slate-600">
        User not found. Please login.
      </p>
    )
  }

  const profileImageUrl =
    user.image && !imgError
      ? `http://localhost:8000/uploads/${user.image}`
      : null

  const fullName =
    `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email
  const initials = (user.firstName?.[0] || user.email?.[0] || "U").toUpperCase()

  const startEditing = (section) => {
    setDraft(details)
    setEditingSection(section)
  }

  const cancelEditing = () => {
    setDraft(details)
    setEditingSection(null)
  }

  const saveEditing = () => {
    setDetails(draft)
    if (user?._id) {
      localStorage.setItem(`profile_details_${user._id}`, JSON.stringify(draft))
    }
    setEditingSection(null)
  }

  return (
    <div className="min-h-screen bg-gray-700 px-4 py-8 text-[#e4e6eb]">
      <div className="mx-auto max-w-xl space-y-5">
        <div className="relative rounded-xl bg-gray-800 p-6 text-center shadow-lg">
          <Link
            to={`/edituser/${user._id}`}
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-[#3a3b3c] px-3 py-1.5 text-sm font-medium text-[#e4e6eb] transition-colors hover:bg-[#4e4f50]"
          >
            <Pencil className="h-4 w-4" />
            <span>Edit</span>
          </Link>

          {profileImageUrl ? (
            <img
              src={profileImageUrl}
              alt={fullName}
              onError={() => setImgError(true)}
              className="mx-auto h-32 w-32 rounded-full border-4 border-[#3a3b3c] object-cover"
            />
          ) : (
            <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border-4 border-[#3a3b3c] bg-[#3a3b3c] text-4xl font-bold text-white">
              {initials}
            </div>
          )}

          <h2 className="mt-4 text-2xl font-bold text-[#e4e6eb]">{fullName}</h2>
          <p className="mt-1 text-sm text-[#b0b3b8]">{user.email}</p>
          {user.phone && (
            <p className="mt-1 text-sm text-[#b0b3b8]">Phone: {user.phone}</p>
          )}
        </div>

        <div className="rounded-xl bg-[#242526] p-6 shadow-lg space-y-6">
          <section>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#e4e6eb]">
                Personal details
              </h3>
              <button
                type="button"
                onClick={() =>
                  editingSection === "personal"
                    ? cancelEditing()
                    : startEditing("personal")
                }
                aria-label="Edit personal details"
                className="rounded-full p-2 text-[#b0b3b8] transition-colors hover:bg-[#3a3b3c] hover:text-white"
              >
                <Pencil className="h-4 w-4" />
              </button>
            </div>

            {editingSection === "personal" ? (
              <div className="mt-3 space-y-3">
                <input
                  type="text"
                  value={draft.location}
                  onChange={(e) =>
                    setDraft({ ...draft, location: e.target.value })
                  }
                  placeholder="City (e.g. Butwal)"
                  className="w-full rounded-lg border border-[#3e4042] bg-[#3a3b3c] px-3 py-2 text-sm text-[#e4e6eb] outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  value={draft.birthday}
                  onChange={(e) =>
                    setDraft({ ...draft, birthday: e.target.value })
                  }
                  placeholder="Birthday (e.g. June 12, 2005)"
                  className="w-full rounded-lg border border-[#3e4042] bg-[#3a3b3c] px-3 py-2 text-sm text-[#e4e6eb] outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  value={draft.relationship}
                  onChange={(e) =>
                    setDraft({ ...draft, relationship: e.target.value })
                  }
                  placeholder="Relationship status"
                  className="w-full rounded-lg border border-[#3e4042] bg-[#3a3b3c] px-3 py-2 text-sm text-[#e4e6eb] outline-none focus:border-blue-500"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={cancelEditing}
                    className="rounded-lg bg-[#3a3b3c] px-4 py-1.5 text-sm font-medium hover:bg-[#4e4f50]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={saveEditing}
                    className="rounded-lg bg-[#2374e1] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#1b64c7]"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-3 space-y-3.5 text-[15px]">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-[#b0b3b8]" />
                  {details.location ? (
                    <span>
                      Lives in{" "}
                      <strong className="font-semibold">
                        {details.location}
                      </strong>
                    </span>
                  ) : (
                    <span className="text-[#b0b3b8]">No location added</span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <Cake className="h-5 w-5 shrink-0 text-[#b0b3b8]" />
                  {details.birthday ? (
                    <span className="font-medium">{details.birthday}</span>
                  ) : (
                    <span className="text-[#b0b3b8]">No birthday added</span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5 shrink-0 text-[#b0b3b8]" />
                  {details.relationship ? (
                    <span className="flex items-center gap-1.5">
                      <span>{details.relationship}</span>
                      <Lock className="h-3.5 w-3.5 text-[#b0b3b8]" />
                    </span>
                  ) : (
                    <span className="text-[#b0b3b8]">
                      No relationship status added
                    </span>
                  )}
                </div>
              </div>
            )}
          </section>

          {/* Work */}
          <section>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#e4e6eb]">Work</h3>
              <button
                type="button"
                onClick={() =>
                  editingSection === "work"
                    ? cancelEditing()
                    : startEditing("work")
                }
                aria-label="Edit work"
                className="rounded-full p-2 text-[#b0b3b8] transition-colors hover:bg-[#3a3b3c] hover:text-white"
              >
                <Pencil className="h-4 w-4" />
              </button>
            </div>

            {editingSection === "work" ? (
              <div className="mt-3 space-y-3">
                <input
                  type="text"
                  value={draft.workTitle}
                  onChange={(e) =>
                    setDraft({ ...draft, workTitle: e.target.value })
                  }
                  placeholder="Work title or workplace"
                  className="w-full rounded-lg border border-[#3e4042] bg-[#3a3b3c] px-3 py-2 text-sm text-[#e4e6eb] outline-none focus:border-blue-500"
                />
                <input
                  type="text"
                  value={draft.workDuration}
                  onChange={(e) =>
                    setDraft({ ...draft, workDuration: e.target.value })
                  }
                  placeholder="Duration (e.g. Mar 16, 2022 - Present)"
                  className="w-full rounded-lg border border-[#3e4042] bg-[#3a3b3c] px-3 py-2 text-sm text-[#e4e6eb] outline-none focus:border-blue-500"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={cancelEditing}
                    className="rounded-lg bg-[#3a3b3c] px-4 py-1.5 text-sm font-medium hover:bg-[#4e4f50]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={saveEditing}
                    className="rounded-lg bg-[#2374e1] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#1b64c7]"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-3 flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3a3b3c]">
                  <Briefcase className="h-5 w-5 text-[#e4e6eb]" />
                </span>
                <div>
                  <p className="text-[15px] font-semibold text-[#e4e6eb]">
                    {details.workTitle || "No work added"}
                  </p>
                  {details.workDuration && (
                    <p className="text-xs text-[#b0b3b8]">
                      {details.workDuration}
                    </p>
                  )}
                </div>
              </div>
            )}
          </section>

          <section>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#e4e6eb]">Education</h3>
              <button
                type="button"
                onClick={() =>
                  editingSection === "education"
                    ? cancelEditing()
                    : startEditing("education")
                }
                aria-label="Edit education"
                className="rounded-full p-2 text-[#b0b3b8] transition-colors hover:bg-[#3a3b3c] hover:text-white"
              >
                <Pencil className="h-4 w-4" />
              </button>
            </div>

            {editingSection === "education" ? (
              <div className="mt-3 space-y-3">
                <input
                  type="text"
                  value={draft.education}
                  onChange={(e) =>
                    setDraft({ ...draft, education: e.target.value })
                  }
                  placeholder="School or college name"
                  className="w-full rounded-lg border border-[#3e4042] bg-[#3a3b3c] px-3 py-2 text-sm text-[#e4e6eb] outline-none focus:border-blue-500"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={cancelEditing}
                    className="rounded-lg bg-[#3a3b3c] px-4 py-1.5 text-sm font-medium hover:bg-[#4e4f50]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={saveEditing}
                    className="rounded-lg bg-[#2374e1] px-4 py-1.5 text-sm font-medium text-white hover:bg-[#1b64c7]"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-3 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3a3b3c]">
                  <GraduationCap className="h-5 w-5 text-[#e4e6eb]" />
                </span>
                <p className="text-[15px] font-semibold text-[#e4e6eb]">
                  {details.education || "No education added"}
                </p>
              </div>
            )}
          </section>

          {/* See more */}
          <div>
            <button
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              className="flex w-full items-center gap-3 rounded-lg py-1.5 text-[15px] font-medium text-[#b0b3b8] transition-colors hover:text-[#e4e6eb]"
            >
              <MoreHorizontal className="h-5 w-5 shrink-0" />
              <span>{showMore ? "See less" : "See more"}</span>
            </button>

            {showMore && (
              <div className="mt-3 space-y-2.5 border-t border-[#3e4042] pt-3 text-sm text-[#b0b3b8]">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>{user.email}</span>
                </div>
                {user.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0" />
                    <span>{user.phone}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
