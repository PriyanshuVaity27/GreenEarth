// client/src/components/features/developers/corporate/CorporateDeveloperDetails.jsx
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../ui/card';
// Assuming a hook exists to fetch single entity details: useDeveloperDetails(id)

const CorporateDeveloperDetails = ({ developer }) => {
    if (!developer) return <div>No details available.</div>;

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="text-primary-blue">{developer.name} ({developer.grade})</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-x-8 gap-y-4">
                <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-500">Head Office</p>
                    <p className="text-base font-semibold">{developer.head_office_city}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-500">No. of Buildings</p>
                    <p className="text-base font-semibold">{developer.no_of_buildings}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-500">Contact / Email</p>
                    <p className="text-base">{developer.common_contact} / {developer.email_id}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-500">Website</p>
                    <a href={developer.website_link} target="_blank" rel="noopener noreferrer" className="text-primary-green hover:underline">View Site</a>
                </div>
                {/* Additional details like Presence City, LinkedIn, etc. */}
            </CardContent>
        </Card>
    );
};

export default CorporateDeveloperDetails;