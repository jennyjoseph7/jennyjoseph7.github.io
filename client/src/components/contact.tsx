import { useState } from "react";
import { Mail, MapPin, Check, Copy, Send, Linkedin, ExternalLink, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const contactChannels = [
    {
      id: "email",
      label: "Email",
      value: "jennyjosephksj7@gmail.com",
      href: "mailto:jennyjosephksj7@gmail.com",
      displayValue: "jennyjosephksj7@gmail.com",
      tag: "Direct Inbox",
      actionLabel: "Send Email",
      icon: Mail,
      accent: {
        bg: "bg-blue-500/10 dark:bg-blue-500/[0.08]",
        text: "text-blue-600 dark:text-blue-400",
        border: "border-blue-500/20",
        hoverBorder: "hover:border-blue-500/40",
      },
    },
    {
      id: "phone",
      label: "Phone & WhatsApp",
      value: "+919035937158",
      displayValue: "+91 90359 37158",
      href: "https://wa.me/919035937158",
      tag: "Direct & WhatsApp",
      actionLabel: "Chat on WhatsApp",
      icon: MessageCircle,
      accent: {
        bg: "bg-emerald-500/10 dark:bg-emerald-500/[0.08]",
        text: "text-emerald-600 dark:text-emerald-400",
        border: "border-emerald-500/20",
        hoverBorder: "hover:border-emerald-500/40",
      },
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "https://www.linkedin.com/in/jenny-joseph-k-b6a50a230",
      displayValue: "linkedin.com/in/jenny-joseph-k",
      href: "https://www.linkedin.com/in/jenny-joseph-k-b6a50a230",
      tag: "Professional Network",
      actionLabel: "View Profile",
      icon: Linkedin,
      accent: {
        bg: "bg-indigo-500/10 dark:bg-indigo-500/[0.08]",
        text: "text-indigo-600 dark:text-indigo-400",
        border: "border-indigo-500/20",
        hoverBorder: "hover:border-indigo-500/40",
      },
    },
    {
      id: "location",
      label: "Location",
      value: "Bengaluru, Karnataka, India",
      displayValue: "Bengaluru, Karnataka, India",
      tag: "IST (UTC +5:30), Remote or Hybrid",
      actionLabel: "Base Location",
      icon: MapPin,
      accent: {
        bg: "bg-amber-500/10 dark:bg-amber-500/[0.08]",
        text: "text-amber-600 dark:text-amber-400",
        border: "border-amber-500/20",
        hoverBorder: "hover:border-amber-500/40",
      },
    },
  ];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(id);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="contact" className="py-24 bg-transparent relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-zinc-900 dark:text-white tracking-tight mb-3">
              Let's Connect
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto">
              Direct channels for AI engineering roles, technical architecture inquiries, and collaboration.
            </p>
          </div>

          {/* Main Card Container */}
          <div className="bg-card border border-border shadow-sm rounded-2xl overflow-hidden">
            {/* Header Status Bar */}
            <div className="px-6 py-4 bg-muted/50 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-xs font-semibold text-foreground">
                  Open to Engineering Opportunities
                </span>
                <span className="text-xs text-muted-foreground">
                  Applied AI & Full-Stack
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                <span>Response: &lt; 24 hours</span>
              </div>
            </div>

            {/* Flat Grid of Contact Channels */}
            <div className="divide-y divide-border">
              <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
                {contactChannels.slice(0, 2).map((channel) => {
                  const IconComponent = channel.icon;

                  return (
                    <div
                      key={channel.id}
                      className="p-6 flex flex-col justify-between gap-4 hover:bg-muted/30 transition-colors duration-150"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className={`p-1.5 rounded-lg ${channel.accent.bg} ${channel.accent.text} border ${channel.accent.border}`}>
                              <IconComponent className="h-4 w-4" />
                            </div>
                            <span className="text-xs font-bold text-foreground">
                              {channel.label}
                            </span>
                          </div>

                          <span className="text-[11px] text-muted-foreground">
                            {channel.tag}
                          </span>
                        </div>

                        <div className="text-xs sm:text-sm text-foreground font-medium truncate">
                          {channel.displayValue}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        {channel.href ? (
                          <a
                            href={channel.href}
                            target={channel.id === "email" ? undefined : "_blank"}
                            rel={channel.id === "email" ? undefined : "noopener noreferrer"}
                            className={`inline-flex items-center gap-1 text-xs font-medium ${channel.accent.text} hover:underline`}
                          >
                            <span>{channel.actionLabel}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <span className="text-xs text-muted-foreground font-medium">
                            {channel.actionLabel}
                          </span>
                        )}

                        <button
                          onClick={() => handleCopy(channel.id, channel.value)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] text-muted-foreground hover:text-foreground bg-background border border-border hover:border-foreground/25 transition-colors cursor-pointer"
                          title={`Copy ${channel.label}`}
                        >
                          {copiedField === channel.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                              <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-border">
                {contactChannels.slice(2, 4).map((channel) => {
                  const IconComponent = channel.icon;

                  return (
                    <div
                      key={channel.id}
                      className="p-6 flex flex-col justify-between gap-4 hover:bg-muted/30 transition-colors duration-150"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className={`p-1.5 rounded-lg ${channel.accent.bg} ${channel.accent.text} border ${channel.accent.border}`}>
                              <IconComponent className="h-4 w-4" />
                            </div>
                            <span className="text-xs font-bold text-foreground">
                              {channel.label}
                            </span>
                          </div>

                          <span className="text-[11px] text-muted-foreground">
                            {channel.tag}
                          </span>
                        </div>

                        <div className="text-xs sm:text-sm text-foreground font-medium truncate">
                          {channel.displayValue}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-border">
                        {channel.href ? (
                          <a
                            href={channel.href}
                            target={channel.id === "email" ? undefined : "_blank"}
                            rel={channel.id === "email" ? undefined : "noopener noreferrer"}
                            className={`inline-flex items-center gap-1 text-xs font-medium ${channel.accent.text} hover:underline`}
                          >
                            <span>{channel.actionLabel}</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        ) : (
                          <span className="text-xs text-muted-foreground font-medium">
                            {channel.actionLabel}
                          </span>
                        )}

                        <button
                          onClick={() => handleCopy(channel.id, channel.value)}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] text-muted-foreground hover:text-foreground bg-background border border-border hover:border-foreground/25 transition-colors cursor-pointer"
                          title={`Copy ${channel.label}`}
                        >
                          {copiedField === channel.id ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
                              <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Availability Note */}
            <div className="px-6 py-4 border-t border-border bg-muted/20 text-center text-xs text-muted-foreground">
              Based in Bengaluru, available for on-site, hybrid, or remote roles
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}