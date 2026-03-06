export type AIEvent = {
    id: string;
    agentName: string;
    action: string;
    confidenceScore: number;
    reasoningChain: string[];
    sourceReference: string;
    timestamp: string;
};

export const mockEvents: AIEvent[] = [
    {
        id: "trc-1049-uuid",
        agentName: "Support-Bot-01",
        action: "Refund Issued",
        confidenceScore: 98,
        reasoningChain: [
            "User requested refund for order #99281.",
            "Checked order status: Delivered 2 days ago.",
            "Checked return policy: 30-day no-questions-asked refund allowed.",
            "Initiated refund process via Stripe API.",
            "Refund successful. Emailed receipt to user."
        ],
        sourceReference: "ReturnPolicy_v2.pdf",
        timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    },
    {
        id: "trc-8821-uuid",
        agentName: "Data-Ingestor-Alpha",
        action: "Schema Updated",
        confidenceScore: 85,
        reasoningChain: [
            "Detected new column 'user_preferences' in incoming JSON payload.",
            "Compared against current DB schema 'public.users'.",
            "Drafted ALTER TABLE migration.",
            "Migration applied successfully."
        ],
        sourceReference: "DB_Schema_Docs_v1.4.md",
        timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    },
    {
        id: "trc-3329-uuid",
        agentName: "Security-Sentinel",
        action: "Access Blocked",
        confidenceScore: 100,
        reasoningChain: [
            "Incoming login request from IP 192.168.1.100.",
            "IP lookup indicates known malicious VPN.",
            "Failed 5 previous password attempts.",
            "Account locked for 30 minutes to prevent brute force."
        ],
        sourceReference: "Security_Protocols_Annex_B",
        timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    },
    {
        id: "trc-5510-uuid",
        agentName: "HR-Assistant-Bot",
        action: "Interview Scheduled",
        confidenceScore: 92,
        reasoningChain: [
            "Candidate 'Jane Doe' moved to 'Interview' stage in ATS.",
            "Checked hiring manager's calendar for next week.",
            "Found open 45-minute slot on Tuesday at 2:00 PM.",
            "Sent calendar invite to candidate and manager."
        ],
        sourceReference: "Standard_Hiring_Procedure",
        timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    }
];
