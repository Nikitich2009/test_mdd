import { memo, type ReactNode } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface ErrorMessageProps {
  readonly title?: string;
  readonly message?: string;
  readonly onRetry?: () => void;
  readonly children?: ReactNode;
}

export const ErrorMessage = memo<ErrorMessageProps>(({ 
  title = "Произошла ошибка", 
  message, 
  onRetry,
  children 
}) => (
  <div className="flex flex-col items-center justify-center py-12 px-4">
    <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
      <AlertCircle className="w-8 h-8 text-red-600" />
    </div>
    
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
    
    {message && (
      <p className="text-gray-600 text-center mb-6 max-w-md">{message}</p>
    )}
    
    {children}
    
    {onRetry && (
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
        type="button"
      >
        <RefreshCw className="w-4 h-4" />
        Попробовать снова
      </button>
    )}
  </div>
));

ErrorMessage.displayName = "ErrorMessage";