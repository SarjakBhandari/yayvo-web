// app/consumer/profile/page.tsx
import React from "react";
import { redirect } from "next/navigation";
import ProfilePanel from "../_components/profilePanel";
import Sidebar from "../_components/sidebar";
import ConsumerReviews from "../_components/reviews";
import { getAuthToken, getUserData } from "@/lib/cookie";
import { fetchBackend } from "@/lib/api/backend-fetch";
import { API } from "@/lib/api/endpoints";

export default async function ConsumerProfilePage() {
  const userData = await getUserData();
  const authId = userData?.id ?? userData?.user?.id ?? null;

  if (!authId) redirect("/login");

  const token = await getAuthToken();
  const response = await fetchBackend(
    API.Consumer.CONSUMER_BY_AUTH.replace(":authId", encodeURIComponent(String(authId))),
    {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      cache: "no-store",
    }
  );
  if (!response.ok) {
    throw new Error(`Failed to load consumer profile (${response.status}).`);
  }

  const profileResponse = await response.json();
  const consumer = profileResponse?.data?.data ?? profileResponse?.data;

  if (!consumer) redirect("/login");

  return (
    <>
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .profile-root {
          height: 100vh;
          display: flex;
          background: #F5F0E8;
          font-family: 'DM Sans', sans-serif;
          overflow: hidden;
          position: relative;
        }

        /* Ambient blobs */
        .profile-blob {
          position: fixed;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
          z-index: 0;
        }
        .profile-blob-1 {
          width: 460px; height: 460px;
          background: radial-gradient(circle, rgba(201,169,110,0.11) 0%, transparent 70%);
          top: -120px; left: 200px;
        }
        .profile-blob-2 {
          width: 320px; height: 320px;
          background: radial-gradient(circle, rgba(139,107,61,0.07) 0%, transparent 70%);
          bottom: 40px; right: 60px;
        }

        /* Sidebar */
        .profile-sidebar-col {
          position: relative;
          z-index: 1;
          flex: 0 0 260px;
          padding: 28px 0 28px 28px;
          display: flex;
          flex-direction: column;
        }
        .profile-sidebar-panel {
          flex: 1;
          background: #FAFAF8;
          border: 1px solid #E8E4DC;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 24px rgba(26,22,18,0.05);
          display: flex;
          flex-direction: column;
        }

        /* Main scrollable area */
        .profile-main {
          position: relative;
          z-index: 1;
          flex: 1;
          padding: 28px 28px 40px 16px;
          overflow-y: auto;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 32px;
          scrollbar-width: thin;
          scrollbar-color: #D4C8B4 transparent;
        }
        .profile-main::-webkit-scrollbar { width: 4px; }
        .profile-main::-webkit-scrollbar-thumb { background: #D4C8B4; border-radius: 4px; }

        .profile-inner {
          max-width: 860px;
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 32px;
        }

        /* Divider between profile panel and reviews */
        .profile-section-divider {
          height: 1px;
          background: linear-gradient(to right, #E8E4DC 0%, transparent 100%);
        }

        @media (max-width: 768px) {
          .profile-sidebar-col { display: none; }
          .profile-main { padding: 20px; }
        }
      `}</style>

      <div className="profile-root mobile-role-shell">
        <div className="profile-blob profile-blob-1" />
        <div className="profile-blob profile-blob-2" />

        {/* Sidebar */}
        <div className="profile-sidebar-col mobile-role-sidebar-col">
          <div className="profile-sidebar-panel mobile-role-sidebar-panel">
            <Sidebar />
          </div>
        </div>

        {/* Main */}
        <main className="profile-main mobile-role-main">
          <div className="profile-inner">
            <ProfilePanel consumer={consumer} />
            <div className="profile-section-divider" />
            <ConsumerReviews authId={consumer.authId ?? String(authId)} />
          </div>
        </main>
      </div>
    </>
  );
}