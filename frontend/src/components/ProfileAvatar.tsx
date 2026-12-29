import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const PROFILE_IMAGE = "/profile.jpeg"
const PROFILE_NAME = "Chiao-Fan"

/** Header avatar that opens the full profile picture in a dialog when clicked. */
export function ProfileAvatar() {
  return (
    <Dialog>
      <DialogTrigger
        className="rounded-full transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        aria-label={`View ${PROFILE_NAME}'s profile picture`}
      >
        <Avatar className="size-[35px]">
          <AvatarImage src={PROFILE_IMAGE} alt="ChiaoGPT" />
          <AvatarFallback className="bg-primary/10 font-display text-primary">
            C
          </AvatarFallback>
        </Avatar>
      </DialogTrigger>

      {/* The X close button is built into DialogContent; top padding keeps it clear of the image. */}
      <DialogContent className="p-3 pt-11 sm:max-w-md" aria-describedby={undefined}>
        <DialogTitle className="sr-only">{PROFILE_NAME}'s profile picture</DialogTitle>
        <img
          src={PROFILE_IMAGE}
          alt={`${PROFILE_NAME}'s profile picture`}
          className="max-h-[80vh] w-full rounded-lg object-contain"
        />
      </DialogContent>
    </Dialog>
  )
}
