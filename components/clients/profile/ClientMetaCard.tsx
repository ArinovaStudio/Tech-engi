"use client";

import { Camera, Loader2 } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useSWRConfig } from "swr";

export default function ClientMetaCard({ user }: { user: any }) {
  const { mutate: globalMutate } = useSWRConfig();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState(user?.image);
  const [imageLoader, setImageLoader] = useState(false);
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

  useEffect(() => {
    const handler = (e: Event) => {
      const section = (e as CustomEvent<{ section?: string }>).detail?.section;
      if (section === "photo") {
        fileInputRef.current?.click();
      }
    };
    window.addEventListener("open-profile-section", handler);
    return () => window.removeEventListener("open-profile-section", handler);
  }, []);

  if (!user) return null;

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      toast.error("Image size must not exceed 5 MB.");
      e.target.value = "";
      return;
    }

    try {
      setImageLoader(true);
      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch(
        "/api/profileimage",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();

      if (data.success) {
        setImage(data.image);
        globalMutate("/api/profile/completion");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to upload image");
    } finally {
      setImageLoader(false);
    }
  };

  return (
    <div className="p-6 border border-[var(--border)] rounded-2xl bg-white flex flex-col md:flex-row items-center md:items-start gap-6 shadow-sm dark:bg-card">
      <div id="profile-photo" className="relative shrink-0">
        <div className="w-24 h-24 rounded-full border-4 border-gray-50 dark:border-slate-800 bg-[var(--primary)] text-white flex items-center justify-center text-3xl font-bold overflow-hidden shadow-sm relative">

          {/* IMAGE */}
          {image ? (
            <img
              src={image}
              alt="avatar"
              className="w-full h-full object-cover"
              onLoad={() => setImageLoader(false)}   // safety
            />
          ) : (
            <span>{user.name?.charAt(0)?.toUpperCase() || "C"}</span>
          )}

          {/* LOADER OVERLAY */}
          {imageLoader && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <Loader2 className="animate-spin text-white" size={22} />
            </div>
          )}
        </div>

        {/* CAMERA BUTTON */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-white border border-[var(--border)] text-[var(--text-primary)] shadow flex items-center justify-center hover:bg-gray-50 dark:bg-card dark:hover:bg-slate-800"
        >
          <Camera size={14} />
        </button>

        {/* INPUT */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleUpload}
          className="hidden"
        />
      </div>
      <div className="text-center md:text-left flex-1">
        <h4 className="text-2xl font-bold font-inter text-[var(--text-primary)]">{user.name}</h4>
        <p className="text-sm font-inter text-[var(--primary)] mt-1 font-semibold tracking-wide uppercase">
          Client
        </p>
        <p className="text-sm font-inter text-[var(--text-muted)] mt-3 max-w-2xl leading-relaxed">
          {user.bio || "No bio added yet. Edit your personal information to tell us about yourself!"}
        </p>
      </div>
    </div>
  );
}