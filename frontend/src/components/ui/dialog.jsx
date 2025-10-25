// client/src/components/ui/dialog.jsx
import React from 'react';

const Dialog = ({ isOpen, onClose, ...props }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={onClose}>
            <DialogContent onClick={e => e.stopPropagation()} {...props} />
        </div>
    );
};

const DialogContent = React.forwardRef(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={`w-full max-w-2xl transform overflow-hidden rounded-lg bg-white p-6 text-left align-middle shadow-2xl transition-all ${className || ''}`}
        {...props}
    />
));
DialogContent.displayName = "DialogContent";

const DialogHeader = ({ className, ...props }) => (
    <div className={`flex flex-col space-y-1.5 text-center sm:text-left ${className || ''}`} {...props} />
);
DialogHeader.displayName = "DialogHeader";

const DialogTitle = ({ className, ...props }) => (
    <h3 className={`text-lg font-semibold leading-none tracking-tight ${className || ''}`} {...props} />
);
DialogTitle.displayName = "DialogTitle";

const DialogDescription = ({ className, ...props }) => (
    <p className={`text-sm text-gray-500 ${className || ''}`} {...props} />
);
DialogDescription.displayName = "DialogDescription";

export { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription };