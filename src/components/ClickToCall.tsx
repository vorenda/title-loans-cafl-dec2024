type ClickToCallProps = {
  phoneNumber: string
  className?: string
  children?: React.ReactNode
}

export default function ClickToCall({ phoneNumber, className = 'btn btn-primary btn-lg', children }: ClickToCallProps) {
  return (
    <a href={`tel:${phoneNumber}`} className={className}>
      {children || `Call ${phoneNumber}`}
    </a>
  )
}
