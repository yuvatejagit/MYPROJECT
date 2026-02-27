import axios from "axios";

// Temporary mock API URL (replace with your backend endpoint if available)
const API_URL = "https://jsonplaceholder.typicode.com/posts";

/**
 * Fetch activity logs for the Audit Trail Dashboard
 * Each log contains:
 *  - id: unique identifier
 *  - user: who performed the action
 *  - action: what action was performed
 *  - resource: on which resource (file, record, profile, etc.)
 *  - status: success/failure
 *  - timestamp: when the action occurred
 */
export const fetchActivities = async () => {
  // For demo, return mock data
  return [
    { id: 1, user: "Charan", action: "Login", resource: "System", status: "Success", timestamp: "2026-02-19 10:00 AM" },
    { id: 2, user: "Naresh", action: "Updated Profile", resource: "User Profile", status: "Success", timestamp: "2026-02-19 11:30 AM" },
    { id: 3, user: "Charlie", action: "Deleted Record", resource: "Financial Record", status: "Success", timestamp: "2026-02-19 12:00 PM" },
    { id: 4, user: "Charan", action: "Logout", resource: "System", status: "Success", timestamp: "2026-02-19 01:00 PM" },
    { id: 5, user: "Naresh", action: "Failed Login", resource: "System", status: "Failed", timestamp: "2026-02-19 01:15 PM" },
    { id: 6, user: "Manikanta", action: "Created Record", resource: "Client Database", status: "Success", timestamp: "2026-02-19 01:45 PM" },
    { id: 7, user: "Kedareswar", action: "Accessed Confidential File", resource: "HR Documents", status: "Success", timestamp: "2026-02-19 02:10 PM" },
    { id: 8, user: "Pavan", action: "Deleted Record", resource: "Inventory Database", status: "Failed", timestamp: "2026-02-19 02:30 PM" },
    { id: 9, user: "Dhunush", action: "Changed Password", resource: "User Account", status: "Success", timestamp: "2026-02-19 03:00 PM" },
    { id: 10, user: "Abhiram", action: "Uploaded File", resource: "Project Documents", status: "Success", timestamp: "2026-02-19 03:30 PM" },
    { id: 11, user: "Naveen", action: "Downloaded File", resource: "Client Reports", status: "Success", timestamp: "2026-02-19 04:00 PM" },
    { id: 12, user: "Manoj", action: "Failed Login", resource: "System", status: "Failed", timestamp: "2026-02-19 04:15 PM" },
    { id: 13, user: "Cezar", action: "Updated Settings", resource: "System Config", status: "Success", timestamp: "2026-02-19 04:45 PM" },
    { id: 14, user: "Bhargav", action: "Deleted Record", resource: "Marketing Database", status: "Success", timestamp: "2026-02-19 05:00 PM" },
    { id: 15, user: "Mahesh", action: "Login", resource: "System", status: "Success", timestamp: "2026-02-19 05:15 PM" },
  ];
};