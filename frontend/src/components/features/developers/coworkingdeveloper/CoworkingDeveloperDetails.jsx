// client/src/components/features/developers/coworking/CoworkingDeveloperDetails.jsx
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../ui/card';

const CoworkingDeveloperDetails = ({ developer }) => {
    if (!developer) return <div>No details available.</div>;

    return (
        <Card className="shadow-lg">
            <CardHeader>
                <CardTitle className="text-primary-blue">{developer.name} ({developer.grade})</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-x-8 gap-y-4">
                {/* Coworking specific detail */}
                <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-500">No. of Spaces</p>
                    <p className="text-base font-semibold">{developer.no_of_coworking_spaces}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-500">Presence</p>
                    <p className="text-base">{developer.presence_city}</p>
                </div>
                <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-500">Website</p>
                    <a href={developer.website_link} target="_blank" rel="noopener noreferrer" className="text-primary-green hover:underline">View Site</a>
                </div>
                {/* General Details */}
                <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-500">Contact / Email</p>
                    <p className="text-base">{developer.common_contact} / {developer.email_id}</p>
                </div>
            </CardContent>
        </Card>
    );
};

export default CoworkingDeveloperDetails;