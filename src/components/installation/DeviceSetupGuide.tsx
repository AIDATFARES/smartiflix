"use client";

import { Apple, Box, ChevronDown, Download, HelpCircle, Monitor, Satellite, Smartphone, Tv } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const devices = [
  { id: "smart-tv", label: "Smart TV", icon: Monitor, title: "Smart TV Setup (Samsung, LG, Sony, etc.)", app: "Smart IPTV or IPTV Smarters", note: "Samsung TVs commonly use Smart IPTV, while LG TVs can use IPTV Smarters or SS IPTV." },
  { id: "firestick", label: "Firestick", icon: Tv, title: "Firestick Setup", app: "IPTV Smarters Pro or TiviMate", note: "Install your preferred IPTV player from the Amazon Appstore, then sign in with the details from your welcome email." },
  { id: "android", label: "Android", icon: Smartphone, title: "Android Setup", app: "IPTV Smarters Pro or TiviMate", note: "Download your player from Google Play and use your supplied playlist details to sign in." },
  { id: "ios", label: "iOS", icon: Apple, title: "iPhone & iPad Setup", app: "IPTV Smarters Player", note: "Install a compatible player from the App Store and enter the credentials from your welcome email." },
  { id: "mag", label: "MAG Box", icon: Box, title: "MAG Box Setup", app: "Portal URL", note: "Send your MAG device MAC address to support so we can activate your portal before setup." },
  { id: "enigma", label: "Enigma2", icon: Satellite, title: "Enigma2 Setup", app: "XtreamTV or E-Channelizer", note: "Use a compatible Enigma2 plugin and add the playlist details supplied with your subscription." },
];

const faqs = [
  { question: "1. How do I install IPTV on a Smart TV?", answer: "Install a compatible player such as Smart IPTV or IPTV Smarters from your TV's app store, then add the M3U URL or Xtream credentials from your welcome email." },
  { question: "2. Where do I find my M3U URL?", answer: "Your M3U URL is included in the welcome email sent after activation. Contact support if you need it resent." },
  { question: "3. How can I reduce buffering?", answer: "Use a stable internet connection, restart your device and router, and select an appropriate quality setting for your connection." },
  { question: "4. How do I set up Smartiflix using Xtream Codes API?", answer: "Choose Xtream Codes API in your player and enter the server URL, username, and password from your welcome email." },
  { question: "5. Can I connect using a MAC address (Portal URL)?", answer: "Yes. MAG and compatible portal devices can be activated using their MAC address. Send it to our support team for assistance." },
];

export default function DeviceSetupGuide() {
  const [activeDevice, setActiveDevice] = useState("smart-tv");
  const device = devices.find((item) => item.id === activeDevice) ?? devices[0];
  const DeviceIcon = device.icon;

  return (
    <section className="mb-16 md:mb-[100px]">
      <header className="mx-auto mb-9 max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl">Device Setup Instructions</h2>
        <p className="mt-3 text-base text-text-secondary">Select your device to receive clear setup instructions.</p>
      </header>

      <div className="mb-7 flex flex-wrap justify-center gap-2">
        {devices.map((item) => {
          const Icon = item.icon;
          const active = item.id === activeDevice;
          return (
            <button 
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${active ? "border-primary-600 bg-[#E3244D] text-white shadow-lg shadow-primary-600/30" : "border-border-subtle bg-background text-text-secondary hover:border-accent-border/60 hover:text-text-primary hover:bg-primary-500/10"}`} 
              key={item.id} 
              onClick={() => setActiveDevice(item.id)} 
              type="button"
            >
              <Icon className="h-4 w-4" />{item.label}
            </button>
          );
        })}
      </div>

      <article className="mx-auto max-w-[1000px] rounded-3xl border-2 border-[#E3244D] bg-background p-6 sm:p-10 shadow-2xl overflow-hidden">
        
        {/* Device Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 border-b border-border-subtle pb-6 mb-8">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-500/10 shrink-0">
            <DeviceIcon className="h-8 w-8 text-[#E3244D]" />
          </div>
          <div>
            <h3 className="text-2xl font-black text-text-primary sm:text-3xl">{device.title}</h3>
            <p className="mt-1 text-text-secondary font-medium">Follow these steps to configure your {device.label} for Smartiflix.</p>
          </div>
        </div>
        
        {/* Important Note */}
        {device.note && (
          <div className="mb-8 rounded-2xl border border-primary-200 bg-primary-500/10/50 p-5 flex items-start gap-4">
            <HelpCircle className="h-6 w-6 text-[#E3244D] shrink-0" />
            <div>
              <h4 className="font-bold text-text-primary mb-1">Important Note</h4>
              <p className="text-sm leading-relaxed text-text-secondary">{device.note}</p>
            </div>
          </div>
        )}

        {/* Steps Grid */}
        <div className="space-y-6">
          <SetupStep 
            number="1" 
            title="Install IPTV App"
          >
            Navigate to your device's app store, search for <strong>{device.app}</strong>, and install the application directly to your device.
          </SetupStep>
          
          <SetupStep 
            number="2" 
            title="Configure your playlist"
          >
            Launch the IPTV app, open its settings menu, and enter the M3U playlist details or Xtream Codes credentials supplied in your welcome email.
            <div className="mt-4">
              <CodeLine label="M3U URL" text="Use the secure playlist URL from your welcome email" />
            </div>
          </SetupStep>
          
          <SetupStep 
            number="3" 
            title="Start Watching"
          >
            Save your settings and allow the app a few moments to load the channels. You now have immediate access to live channels, movies and TV shows in stunning 4K quality!
          </SetupStep>
        </div>
      </article>

      <div className="mx-auto mt-20 max-w-[1000px]">
        <h2 className="mb-8 text-center text-3xl font-extrabold tracking-tight text-text-primary sm:text-4xl">Installation FAQ</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {faqs.map((faq) => (
            <div className="flex flex-col rounded-2xl overflow-hidden border border-border-subtle bg-background shadow-sm hover:border-accent-border transition-colors" key={faq.question}>
              <div className="bg-background-secondary border-b border-border-subtle px-5 py-4 flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-[#E3244D] shrink-0" />
                <h3 className="text-base sm:text-lg font-bold text-text-primary leading-snug">
                  {faq.question}
                </h3>
              </div>
              <div className="p-5 text-sm text-text-secondary leading-relaxed bg-background flex-1">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SetupStep({ children, number, title }: { children: React.ReactNode; number: string; title: string }) {
  return (
    <div className="flex flex-col sm:flex-row gap-6 bg-background border border-border-subtle p-6 sm:p-8 rounded-2xl shadow-sm hover:border-primary-300 transition-colors">
      
      {/* Content */}
      <div className="flex flex-1 gap-5 items-start">
         <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E3244D] text-lg font-extrabold text-white shadow-md">
           {number}
         </span>
         <div className="flex-1 mt-1">
           <h4 className="text-lg font-bold text-text-primary sm:text-xl">{title}</h4>
           <div className="mt-3 text-sm leading-relaxed text-text-secondary">
             {children}
           </div>
         </div>
      </div>
      
    </div>
  );
}

function CodeLine({ label, text }: { label: string; text: string }) {
  return (
    <div className="rounded-xl bg-background-secondary border border-border-subtle px-4 py-3 font-mono text-xs text-text-secondary break-all">
      <span className="font-bold text-[#E3244D] mr-2">{label}:</span> 
      {text}
    </div>
  );
}
