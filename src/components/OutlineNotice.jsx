export default function OutlineNotice({ className = '' }) {
  return (
    <p className={`rounded-lg border-l-4 border-accent bg-accent-50 p-3 text-[0.92rem] text-navy-900 ${className}`}>
      This is a general outline, not the institute’s confirmed syllabus. Please ask the institute for the current syllabus and duration.
    </p>
  )
}
