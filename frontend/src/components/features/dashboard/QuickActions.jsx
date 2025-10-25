// client/src/components/features/dashboard/QuickActions.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardContent } from '../../ui/card';
import { Button } from '../../ui/button';
import { useAuth } from '../../../context/AuthContext';

const QuickActions = () => {
    const { isAdmin } = useAuth();
    const baseRoute = isAdmin ? '/admin' : '/employee';

    const actions = [
        { name: 'Add New Lead', description: 'Log a new client inquiry.', link: `${baseRoute}/leads`, variant: 'default' },
        { name: 'Add New Contact', description: 'Register a new developer, client, or broker.', link: `${baseRoute}/contacts`, variant: 'default' },
        { name: 'Add New Inventory', description: 'Log an available property space.', link: `${baseRoute}/inventory`, variant: 'success' },
        
        // Admin-specific action
        ...(isAdmin ? [{ 
            name: 'Review Approvals', 
            description: 'Check employee update/delete requests.', 
            link: '/admin/pending-actions', 
            variant: 'warning' 
        }] : []),
    ];

    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle className="text-xl">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                {actions.map((action) => (
                    <Link to={action.link} key={action.name} className="block">
                        <Button variant={action.variant} className="w-full justify-start h-auto p-3">
                            <div>
                                <p className="text-sm font-semibold">{action.name}</p>
                                <p className="text-xs font-normal opacity-90">{action.description}</p>
                            </div>
                        </Button>
                    </Link>
                ))}
            </CardContent>
        </Card>
    );
};

export default QuickActions;