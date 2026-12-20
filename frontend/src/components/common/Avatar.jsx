import { getInitials } from '../../utils/formatters'

const sizes = { sm: 'size-6 text-[10px]', md: 'size-10 text-sm', lg: 'size-16 text-lg' }

// Shows the photo if there is one, otherwise the person's initials.
function Avatar({ name, imageUrl, size = 'sm' }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-light font-semibold text-ink ${sizes[size]}`}
    >
      {imageUrl ? (
        <img src={imageUrl} alt="" className="size-full object-cover" />
      ) : (
        getInitials(name)
      )}
    </span>
  )
}

export default Avatar