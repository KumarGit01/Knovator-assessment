import React from 'react';
import { CheckCircleIcon } from '@heroicons/react/24/outline';

interface SuccessMessageProps {
    message: string;
}

const SuccessMessage: React.FC<SuccessMessageProps> = ({ message }) => {
    return (
        <div className="bg-green-50 border border-green-200 rounded-md p-4 flex items-center space-x-3">
            <CheckCircleIcon className="h-5 w-5 text-green-500" />
            <p className="text-green-700">{message}</p>
        </div>
    );
};

export default SuccessMessage;
