import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown"
import { CaretLeftIcon } from "@phosphor-icons/react/dist/ssr/CaretLeft"
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr/CaretRight"
import { CaretUpIcon } from "@phosphor-icons/react/dist/ssr/CaretUp"

const icons = {
  right: CaretRightIcon,
  left: CaretLeftIcon,
  up: CaretUpIcon,
  down: CaretDownIcon,
  "up-right": CaretRightIcon,
  "up-left": CaretLeftIcon,
  "down-right": CaretRightIcon,
  "down-left": CaretLeftIcon,
}

export function DirectionalCaret({
  direction,
  className,
  animated = true,
  disclosure = false,
}: {
  direction: keyof typeof icons
  className: string
  animated?: boolean
  disclosure?: boolean
}) {
  const Icon = icons[direction]

  return (
    <span
      className={`directional-caret ${className}`}
      data-direction={direction}
      data-caret-disclosure={disclosure || undefined}
      aria-hidden="true"
    >
      <span className="directional-caret-track">
        <Icon weight="regular" className="directional-caret-icon" />
        {animated ? <Icon weight="regular" className="directional-caret-icon directional-caret-copy" /> : null}
      </span>
    </span>
  )
}
