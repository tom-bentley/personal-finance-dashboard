"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { ShinyText } from "@/components/lightswind/shiny-text";
import { Switch } from "@/components/lightswind/switch";

const tabs = ["Profile", "Security", "Notifications", "Preferences"];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("Profile");
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    budget: true,
    weekly: false,
  });

  const toggleNotification = (key: keyof typeof notifications) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="flex flex-1 flex-col gap-8 px-12 py-8">
        {/* Header */}
        <div className="flex flex-col gap-1.5">
          <ShinyText
            size="4xl"
            weight="semibold"
            baseColor="var(--text-primary)"
            shineColor="var(--lime)"
            speed={5}
            intensity={0.85}
            className="font-ui"
          >
            Settings
          </ShinyText>
          <p className="font-mono text-[13px] text-[var(--text-tertiary)]">
            Manage your account preferences and security
          </p>
        </div>

        {/* Tab Bar */}
        <div className="flex w-full border-b border-[var(--bg-border)]">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 font-mono text-[13px] transition-colors ${
                activeTab === tab
                  ? "border-b-2 border-[var(--lime)] font-medium text-[var(--text-primary)]"
                  : "font-normal text-[var(--text-tertiary)] hover:text-[var(--text-secondary)]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex w-full gap-8">
          {/* Left Column */}
          <div className="flex flex-1 flex-col gap-6">
            {/* Profile Card */}
            <div className="flex items-center gap-5 bg-[var(--bg-surface)] p-6">
              <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center bg-[var(--bg-border)]">
                <span className="font-ui text-2xl font-semibold text-[var(--text-secondary)]">
                  JD
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <span className="font-ui text-lg font-semibold text-[var(--text-primary)]">John Doe</span>
                <span className="font-mono text-[13px] text-[var(--text-tertiary)]">
                  john.doe@example.com
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  Member since Jan 2023
                </span>
              </div>
              <button className="flex items-center gap-1.5 bg-[var(--bg-border)] px-4 py-2 transition-colors hover:bg-[rgba(255,255,255,0.05)]">
                <Pencil size={13} className="text-[var(--text-secondary)]" />
                <span className="font-mono text-xs text-[var(--text-secondary)]">Edit Photo</span>
              </button>
            </div>

            {/* Personal Information Form */}
            <div className="flex flex-col bg-[var(--bg-surface)]">
              <div className="border-b border-[var(--bg-border)] px-6 py-5">
                <span className="font-ui text-base font-semibold text-[var(--text-primary)]">
                  Personal Information
                </span>
              </div>
              <div className="flex flex-col gap-6 p-6">
                {/* Row 1 */}
                <div className="flex gap-4">
                  <div className="flex flex-1 flex-col gap-2">
                    <label className="font-mono text-xs text-[var(--text-tertiary)]">
                      Full Name
                    </label>
                    <input
                      type="text"
                      defaultValue="John Doe"
                      className="h-10 w-full border border-[var(--bg-border)] bg-[var(--bg-surface)] px-3.5 font-mono text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--lime)]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2">
                    <label className="font-mono text-xs text-[var(--text-tertiary)]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      defaultValue="john.doe@example.com"
                      className="h-10 w-full border border-[var(--bg-border)] bg-[var(--bg-surface)] px-3.5 font-mono text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--lime)]"
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="flex gap-4">
                  <div className="flex flex-1 flex-col gap-2">
                    <label className="font-mono text-xs text-[var(--text-tertiary)]">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      defaultValue="+1 (555) 123-4567"
                      className="h-10 w-full border border-[var(--bg-border)] bg-[var(--bg-surface)] px-3.5 font-mono text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--lime)]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2">
                    <label className="font-mono text-xs text-[var(--text-tertiary)]">
                      Currency
                    </label>
                    <select className="h-10 w-full border border-[var(--bg-border)] bg-[var(--bg-surface)] px-3.5 font-mono text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--lime)]">
                      <option>USD — US Dollar</option>
                      <option>EUR — Euro</option>
                      <option>GBP — British Pound</option>
                    </select>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="flex gap-4">
                  <div className="flex flex-1 flex-col gap-2">
                    <label className="font-mono text-xs text-[var(--text-tertiary)]">
                      Timezone
                    </label>
                    <select className="h-10 w-full border border-[var(--bg-border)] bg-[var(--bg-surface)] px-3.5 font-mono text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--lime)]">
                      <option>America/New_York (UTC-5)</option>
                      <option>America/Los_Angeles (UTC-8)</option>
                      <option>Europe/London (UTC+0)</option>
                    </select>
                  </div>
                  <div className="flex-1" />
                </div>

                {/* Save Button */}
                <div className="flex justify-end">
                  <button className="bg-[var(--lime)] px-6 py-2.5 font-mono text-[13px] font-semibold text-black transition-opacity hover:opacity-90">
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Notifications */}
          <div className="w-[320px] shrink-0 flex flex-col bg-[var(--bg-surface)]">
            <div className="border-b border-[var(--bg-border)] px-6 py-5">
              <span className="font-ui text-base font-semibold text-[var(--text-primary)]">Notifications</span>
            </div>
            <div className="flex flex-col p-6 gap-0">
              {[
                { key: "email" as const, label: "Email Notifications", desc: "Receive updates via email" },
                { key: "push" as const, label: "Push Notifications", desc: "Browser push notifications" },
                { key: "budget" as const, label: "Budget Alerts", desc: "Alert when near budget limit" },
                { key: "weekly" as const, label: "Weekly Reports", desc: "Weekly spending summaries" },
              ].map((item, i, arr) => (
                <div
                  key={item.key}
                  className={`flex items-center justify-between py-4 ${
                    i < arr.length - 1 ? "border-b border-[var(--bg-border)]" : ""
                  }`}
                >
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[13px] font-medium text-[var(--text-primary)]">
                      {item.label}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-tertiary)]">
                      {item.desc}
                    </span>
                  </div>
                  <Switch
                    checked={notifications[item.key]}
                    onCheckedChange={() => toggleNotification(item.key)}
                    trackColor="#BFFF00"
                    size="sm"
                    className="bg-[var(--bg-border)]"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
  );
}
