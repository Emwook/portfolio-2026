import Link from "next/link";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse } from '@fortawesome/free-solid-svg-icons'

export default function HomeRedirect() {
return (
   <Link href="/" className="flex items-center justify-center w-10 h-10 rounded-full transition-all">
        <FontAwesomeIcon icon={faHouse} className="w-10 h-10" />
    </Link>
)
}