interface AlertProps {
  message: string;
  type?: "error" | "success";
}

export default function Alert({ message, type = "error" }: AlertProps) {
  if (!message) return null;

  return (
    <p
      role={type === "error" ? "alert" : "status"}
      className={type === "error"
        ? "mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
        : "mb-4 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800"}
    >
      {message}
    </p>
  );
}
