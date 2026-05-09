import { useState } from 'react'
import type { Listing } from '../types/listing'

interface ListingCardProps {
  listing: Listing
  onContact: (sellerName: string) => void
}

const avatarPalette = [
  { bg: 'bg-campus-green-lt',  text: 'text-campus-green-dk' },
  { bg: 'bg-campus-blue-lt',   text: 'text-campus-blue' },
  { bg: 'bg-campus-purple-lt', text: 'text-campus-purple' },
  { bg: 'bg-campus-amber-lt',  text: 'text-campus-amber' },
  { bg: 'bg-campus-coral-lt',  text: 'text-campus-coral' },
  { bg: 'bg-campus-surface',   text: 'text-campus-muted' },
]

const conditionBadge: Record<string, { label: string; cls: string }> = {
  new:  { label: 'New',      cls: 'bg-campus-green-lt text-campus-green-dk' },
  used: { label: 'Used',     cls: 'bg-campus-amber-lt text-campus-amber' },
  swap: { label: 'Swap',     cls: 'bg-campus-purple-lt text-campus-purple' },
  lost: { label: 'Lost',     cls: 'bg-campus-coral-lt text-campus-coral' },
  ride: { label: 'Rideshare',cls: 'bg-campus-blue-lt text-campus-blue' },
}

function getInitials(name: string) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
}

function getPriceDisplay(listing: Listing) {
  if (listing.price === 0) {
    if (listing.condition === 'swap') return { text: 'Swap only', muted: true }
    if (listing.condition === 'lost') return { text: 'Return item', muted: true }
    if (listing.condition === 'ride') return { text: 'Free seats', muted: true }
    return { text: 'Free', muted: true }
  }
  return { text: `₹${listing.price.toLocaleString('en-IN')}`, muted: false }
}

export default function ListingCard({ listing, onContact }: ListingCardProps) {
  const [wished, setWished] = useState(false)
  const avatarStyle = avatarPalette[listing.id % avatarPalette.length]
  const badge = conditionBadge[listing.condition]
  const price = getPriceDisplay(listing)
  const initials = getInitials(listing.sellerName)
  const isUrgentRide = listing.condition === 'ride' && listing.daysUntilLeaving !== undefined && listing.daysUntilLeaving <= 2

  return (
    <div className="bg-campus-card border border-campus-border rounded-xl overflow-hidden card-hover flex flex-col">
      {/* Thumbnail */}
      <div className="relative bg-campus-surface h-28 flex items-center justify-center">
        {listing.imageUrl ? (
          <>
            <img
              src={listing.imageUrl}
              alt={listing.title}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/35" />
          </>
        ) : (
          <span className="text-4xl select-none">{listing.emoji}</span>
        )}

        {/* Condition badge */}
        <div className="absolute top-2 left-2">
          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${badge.cls}`}>
            {badge.label}
          </span>
        </div>

        {/* Urgency badge for rideshare */}
        {isUrgentRide && (
          <div className="absolute bottom-2 left-2">
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-campus-amber-lt text-campus-amber">
              Leaving in {listing.daysUntilLeaving} day{listing.daysUntilLeaving === 1 ? '' : 's'}!
            </span>
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={() => setWished(w => !w)}
          aria-label="Save to wishlist"
          className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center border transition-all duration-150 ${
            wished
              ? 'bg-campus-coral-lt border-campus-coral text-campus-coral'
              : 'bg-campus-card/90 border-campus-border text-campus-hint hover:border-campus-coral hover:text-campus-coral'
          }`}
        >
          <svg className="w-3.5 h-3.5" fill={wished ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className="p-3 flex flex-col gap-2 flex-1">
        {/* Seller row */}
        <div className="flex items-center gap-1.5 pb-2 border-b border-campus-border">
          <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold flex-shrink-0 ${avatarStyle.bg} ${avatarStyle.text}`}>
            {initials}
          </div>
          <span className="text-campus-muted text-xs truncate flex-1">{listing.sellerName}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-campus-green flex-shrink-0" title="Verified student" />
          <span className="text-campus-hint text-[10px] flex-shrink-0">{listing.createdAt}</span>
        </div>

        {/* Title + desc */}
        <div>
          <p className="text-campus-text text-sm font-medium truncate">{listing.title}</p>
          <p className="text-campus-hint text-xs truncate mt-0.5">{listing.description}</p>
        </div>

        {/* Price + college */}
        <div className="flex items-center justify-between">
          {price.muted
            ? <span className="text-campus-hint text-xs">{price.text}</span>
            : <span className="text-campus-green font-semibold text-sm">{price.text}</span>
          }
          <span className="text-[10px] text-campus-hint bg-campus-surface px-2 py-0.5 rounded-full">{listing.college}</span>
        </div>

        {/* Views */}
        <p className="text-campus-hint text-[10px]">{listing.viewsToday} views today</p>

        {/* Contact button */}
        <button
          onClick={() => onContact(listing.sellerName)}
          className="w-full mt-auto bg-campus-green hover:bg-campus-green-mid text-white text-xs font-medium py-2 rounded-lg transition-colors duration-150"
        >
          Contact seller
        </button>
      </div>
    </div>
  )
}
