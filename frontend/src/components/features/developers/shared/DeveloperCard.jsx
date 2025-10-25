// client/src/components/features/developers/shared/DeveloperCard.jsx
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../../../ui/card';
import { Badge } from '../../../ui/badge';

const DeveloperCard = ({ developer }) => {
    return (
        <Card className="shadow-md hover:shadow-lg transition">
            <CardHeader>
                <CardTitle className="text-primary-blue text-lg">{developer.name}</CardTitle>
                <Badge variant="gradeA">{developer.grade}</Badge>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
                <p><strong>Head Office:</strong> {developer.head_office_city}</p>
                <p><strong>Presence:</strong> {developer.presence_city}</p>
                <p><strong>Contact:</strong> {developer.common_contact} / {developer.email_id}</p>
            </CardContent>
            <CardFooter>
                <p className="text-xs text-gray-500">
                    {/* Dynamically show the specific count */}
                    {developer.no_of_buildings || developer.no_of_coworking_spaces || developer.no_of_warehouses || developer.no_of_malls} Units
                </p>
            </CardFooter>
        </Card>
    );
};

export default DeveloperCard;