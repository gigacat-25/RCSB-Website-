"use client";

import { useState } from "react";
import Link from "next/link";
import { EnvelopeIcon } from "@heroicons/react/24/outline";

export default function NewsletterBar() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!email) return;
        setStatus("loading");
        try {
            const res = await fetch("/api/newsletter/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });
            if (res.ok) {
                setStatus("done");
                setEmail("");
                localStorage.setItem("rcsbSubscribed", "true");
            } else {
                setStatus("error");
            }
        } catch {
            setStatus("error");
        }
    }

    return (
        <div className="border-b border-white/10 py-8 md:py-10 mb-14 relative overflow-hidden">

            <div className="container-custom max-w-[1440px] relative z-10">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left shrink-0">
                        <p className="font-display font-semibold text-[1.5rem] tracking-[-0.03em] text-white">
                            Subscribe to <span className="text-brand-gold">updates</span>
                        </p>
                        <p className="text-white/70 text-[14px] mt-1">
                            Latest news &amp; events. No spam, just impact.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="w-full max-w-md">
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-white/50">
                                    <EnvelopeIcon className="w-4 h-4" />
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email address"
                                    aria-label="Email address"
                                    autoComplete="email"
                                    required
                                    className="w-full bg-white/5 border border-white/20 rounded-full h-12 pl-10 pr-4 text-white placeholder-white/50 focus:outline-none focus-visible:outline-none focus:border-brand-gold transition-colors text-[15px]"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={status === "loading"}
                                className={`btn !min-h-[3rem] !px-6 shrink-0 ${status === "done" ? "bg-green-600 text-white" : "btn-gold"} disabled:opacity-50`}
                            >
                                {status === "loading" ? "…" : status === "done" ? "✓" : "Subscribe"}
                            </button>
                        </div>
                        <p className="text-[12px] text-white/60 mt-3 leading-relaxed">
                            By subscribing, you consent to our processing of your email in accordance with our <Link href="/privacy" className="text-brand-gold underline underline-offset-2 hover:text-white">Privacy Policy</Link>. You can unsubscribe at any time.
                        </p>
                        {status === "error" && (
                            <p className="text-brand-cranberry text-[10px] uppercase font-black tracking-widest mt-1.5">
                                Something went wrong. Try again.
                            </p>
                        )}
                        {status === "done" && (
                            <p className="text-green-400 text-[10px] uppercase font-black tracking-widest mt-1.5">
                                You're on the list!
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
