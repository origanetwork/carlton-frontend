"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { HiUser, HiMail, HiPhone, HiShieldCheck, HiCheck, HiLockClosed } from "react-icons/hi";

export default function DashboardProfile() {
  const [isEditing, setIsEditing] = useState(false);
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    memberSince: "June 2026",
    status: "Pro Member",
  });

  const handleSave = () => {
    setIsEditing(false);
    // Add real API update logic here in the future
    setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      <header>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-3xl font-bold text-foreground"
        >
          My Profile
        </motion.h1>
      </header>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-3xl border border-primary/20 bg-surface-elevated overflow-hidden shadow-xl relative"
      >
        <div className="absolute top-0 left-0 w-full h-32 bg-linear-to-r from-primary/20 to-transparent pointer-events-none" />
        
        <div className="p-8 relative z-10">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="h-24 w-24 rounded-full bg-background border-4 border-primary/30 flex items-center justify-center shadow-[0_0_20px_rgba(60,184,196,0.3)]">
              <HiUser className="h-10 w-10 text-primary-bright" />
            </div>
            
            <div className="text-center sm:text-left flex-1">
              {isEditing ? (
                <input
                  type="text"
                  name="name"
                  value={user.name}
                  onChange={handleChange}
                  className="w-full bg-background/50 border border-primary/30 rounded-xl px-4 py-2 text-foreground font-bold text-xl focus:outline-none focus:border-primary-bright focus:ring-1 focus:ring-primary-bright transition-all"
                />
              ) : (
                <h2 className="text-2xl font-bold text-foreground">{user.name}</h2>
              )}
              <p className="text-accent font-semibold text-sm mt-2 flex items-center justify-center sm:justify-start gap-1">
                <HiShieldCheck className="h-4 w-4" />
                {user.status}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-xl border border-primary/10 bg-background/50 p-5">
              <div className="flex items-center gap-3 text-muted/80 mb-2">
                <HiMail className="h-5 w-5" />
                <span className="text-sm font-medium uppercase tracking-wider">Email</span>
              </div>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                  className="w-full mt-1 bg-background border border-primary/30 rounded-lg px-3 py-2 text-foreground font-semibold focus:outline-none focus:border-primary-bright focus:ring-1 focus:ring-primary-bright transition-all"
                />
              ) : (
                <p className="text-foreground font-semibold pl-8">{user.email}</p>
              )}
            </div>
            
            <div className="rounded-xl border border-primary/10 bg-background/50 p-5">
              <div className="flex items-center gap-3 text-muted/80 mb-2">
                <HiPhone className="h-5 w-5" />
                <span className="text-sm font-medium uppercase tracking-wider">Phone</span>
              </div>
              {isEditing ? (
                <input
                  type="tel"
                  name="phone"
                  value={user.phone}
                  onChange={handleChange}
                  className="w-full mt-1 bg-background border border-primary/30 rounded-lg px-3 py-2 text-foreground font-semibold focus:outline-none focus:border-primary-bright focus:ring-1 focus:ring-primary-bright transition-all"
                />
              ) : (
                <p className="text-foreground font-semibold pl-8">{user.phone}</p>
              )}
            </div>

            <div className="rounded-xl border border-primary/10 bg-background/50 p-5 sm:col-span-2">
              <div className="flex items-center gap-3 text-muted/80 mb-2">
                <HiShieldCheck className="h-5 w-5" />
                <span className="text-sm font-medium uppercase tracking-wider">Membership</span>
              </div>
              <p className="text-foreground font-semibold pl-8">Joined {user.memberSince}</p>
            </div>

            {isEditing && (
              <>
                <div className="rounded-xl border border-primary/10 bg-background/50 p-5 sm:col-span-2">
                  <div className="flex items-center gap-3 text-muted/80 mb-2">
                    <HiLockClosed className="h-5 w-5" />
                    <span className="text-sm font-medium uppercase tracking-wider">Current Password</span>
                  </div>
                  <input
                    type="password"
                    name="currentPassword"
                    value={passwords.currentPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter current password to verify changes"
                    className="w-full mt-1 bg-background border border-primary/30 rounded-lg px-3 py-2 text-foreground font-semibold focus:outline-none focus:border-primary-bright focus:ring-1 focus:ring-primary-bright transition-all"
                  />
                </div>

                <div className="rounded-xl border border-primary/10 bg-background/50 p-5">
                  <div className="flex items-center gap-3 text-muted/80 mb-2">
                    <HiLockClosed className="h-5 w-5" />
                    <span className="text-sm font-medium uppercase tracking-wider">New Password</span>
                  </div>
                  <input
                    type="password"
                    name="newPassword"
                    value={passwords.newPassword}
                    onChange={handlePasswordChange}
                    placeholder="Enter new password"
                    className="w-full mt-1 bg-background border border-primary/30 rounded-lg px-3 py-2 text-foreground font-semibold focus:outline-none focus:border-primary-bright focus:ring-1 focus:ring-primary-bright transition-all"
                  />
                </div>

                <div className="rounded-xl border border-primary/10 bg-background/50 p-5">
                  <div className="flex items-center gap-3 text-muted/80 mb-2">
                    <HiLockClosed className="h-5 w-5" />
                    <span className="text-sm font-medium uppercase tracking-wider">Confirm Password</span>
                  </div>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={passwords.confirmPassword}
                    onChange={handlePasswordChange}
                    placeholder="Confirm new password"
                    className="w-full mt-1 bg-background border border-primary/30 rounded-lg px-3 py-2 text-foreground font-semibold focus:outline-none focus:border-primary-bright focus:ring-1 focus:ring-primary-bright transition-all"
                  />
                </div>
              </>
            )}
          </div>
          
          <div className="mt-10 flex justify-end gap-4">
            {isEditing ? (
              <>
                <button 
                  onClick={() => setIsEditing(false)}
                  className="rounded-xl bg-transparent border border-primary/20 px-6 py-3 text-sm font-bold text-muted hover:text-foreground hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSave}
                  className="rounded-xl bg-primary/10 border border-primary/30 px-6 py-3 text-sm font-bold text-primary-bright hover:bg-primary/20 hover:border-primary/50 transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(60,184,196,0.15)] hover:shadow-[0_0_25px_rgba(60,184,196,0.3)]"
                >
                  <HiCheck className="h-4 w-4" />
                  Save Changes
                </button>
              </>
            ) : (
              <button 
                onClick={() => setIsEditing(true)}
                className="rounded-xl bg-primary/10 border border-primary/30 px-6 py-3 text-sm font-bold text-primary-bright hover:bg-primary/20 hover:border-primary/50 transition-all group hover:shadow-[0_0_15px_rgba(60,184,196,0.2)]"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
