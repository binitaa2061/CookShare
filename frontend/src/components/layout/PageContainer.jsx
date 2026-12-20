// One place that defines the page width and side padding for every section.
function PageContainer({ className = '', children }) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
  )
}

export default PageContainer
