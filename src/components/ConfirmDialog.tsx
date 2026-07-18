interface ConfirmDialogProps {isOpen: boolean; title: string; message: string; confirmText?: string; cancelText?: string; variant?: "danger" | "default"; onConfirmHandle: () => void; onCancelHandle: () => void;}

export default function ConfirmDialog({isOpen, title, message, confirmText = "Ya", cancelText = "Tidak", variant = "default", onConfirmHandle, onCancelHandle,}: ConfirmDialogProps) {
    if (!isOpen) return null;

  const confirmButtonClass = variant === "danger" ? "bg-red-600 hover:bg-red-700" : "bg-blue-600 hover:bg-blue-700";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" onClick={onCancelHandle} aria-hidden="true"/>

      {/* Dialog */}
      <div className="relative bg-white rounded-lg border border-gray-200 shadow-lg w-full max-w-sm p-6">
        <h2 className="text-base font-semibold text-gray-900 mb-2">{title}</h2>
        <p className="text-sm text-gray-500 mb-6">{message}</p>

        <div className="flex justify-end gap-2">
          <button onClick={onCancelHandle} className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition">
            {cancelText}
          </button>
          <button onClick={onConfirmHandle} className={`px-4 py-2 text-sm font-medium text-white rounded-md transition ${confirmButtonClass}`}>
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}