'use client';

import React from 'react';
import { CommunicationLog } from '@/lib/types';
import { Mail, MessageSquare, PhoneCall, AlertCircle } from 'lucide-react';

interface CommunicationLogsProps {
  logs: CommunicationLog[];
}

export default function CommunicationLogs({ logs }: CommunicationLogsProps) {
  const getLogIcon = (type: CommunicationLog['type']) => {
    switch (type) {
      case 'email':
        return <Mail className="w-4 h-4 text-blue-600" />;
      case 'sms':
        return <MessageSquare className="w-4 h-4 text-emerald-600" />;
      case 'whatsapp':
        return <PhoneCall className="w-4 h-4 text-green-600" fill="currentColor" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getServiceBadge = (service: CommunicationLog['service']) => {
    if (service === 'Resend') {
      return (
        <span className="px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-0.5">
          <Mail className="w-2.5 h-2.5" />
          Resend
        </span>
      );
    }
    return (
      <span className="px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-red-50 text-red-700 border border-red-200 flex items-center gap-0.5">
        <MessageSquare className="w-2.5 h-2.5" />
        Twilio
      </span>
    );
  };

  const formatTimestamp = (isoString: string) => {
    try {
      return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch {
      return 'Recent';
    }
  };

  return (
    <div className="flex flex-col h-[350px]">
      {logs.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
          <AlertCircle className="w-8 h-8 opacity-25 mb-2" />
          <p className="text-xs text-[oklch(0.55_0.03_240)]">No notifications sent yet. Register a beneficiary to trigger events.</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto space-y-2 custom-scrollbar pr-1">
          {logs.map((log) => (
            <div
              key={log.id}
              className="rounded-xl bg-gray-50 hover:bg-white border border-gray-200 hover:border-gray-300 p-3 transition-all duration-200 text-xs flex gap-3 items-start"
            >
              <div className="p-2 rounded-lg bg-white border border-gray-200 shrink-0 shadow-sm">
                {getLogIcon(log.type)}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex justify-between items-center gap-2">
                  <span className="font-bold text-[oklch(0.15_0.06_248)] truncate">{log.recipient}</span>
                  <span className="text-[9px] text-[oklch(0.55_0.03_240)] font-mono shrink-0">{formatTimestamp(log.timestamp)}</span>
                </div>
                <p className="text-[11px] text-[oklch(0.45_0.06_240)] leading-normal line-clamp-2 italic">
                  &ldquo;{log.subjectOrPreview}&rdquo;
                </p>
                <div className="flex gap-1.5 pt-0.5">
                  {getServiceBadge(log.service)}
                  <span className="text-[9px] font-mono text-gray-400">ID: {log.id}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
