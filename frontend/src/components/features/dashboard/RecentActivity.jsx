// client/src/components/features/dashboard/RecentActivity.jsx
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../ui/card';
// Import utility for date formatting
import { formatRelativeDate } from '../../../lib/formatters'; // Assumed utility

const mockActivities = [
    { id: 1, type: 'New lead created', entity: 'ABC Corporation - Office Space', time: new Date(Date.now() - 7200000) }, // 2 hours ago
    { id: 2, type: 'Lead status updated', entity: 'XYZ Retail - Qualified', time: new Date(Date.now() - 14400000) }, // 4 hours ago
    { id: 3, type: 'Contact added', entity: 'Jane Doe (Broker)', time: new Date(Date.now() - 86400000) }, // 1 day ago
];

const RecentActivity = ({ activities = mockActivities }) => {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="text-xl">Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-4">
                    {activities.map((activity) => (
                        <li key={activity.id} className="border-l-2 border-primary-blue pl-4 relative">
                            <div className="absolute left-[-6px] top-1 h-3 w-3 bg-primary-blue rounded-full"></div>
                            
                            <p className="text-sm font-medium text-text-dark">{activity.type}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{activity.entity}</p>
                            <p className="text-xs text-gray-400 mt-1">
                                {formatRelativeDate(activity.time)}
                            </p>
                        </li>
                    ))}
                    {activities.length === 0 && <p className="text-gray-500">No recent activity.</p>}
                </ul>
            </CardContent>
        </Card>
    );
};

export default RecentActivity;