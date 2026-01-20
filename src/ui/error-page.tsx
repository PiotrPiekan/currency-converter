import Image from "next/image"

export default function Error() {
  return (
    <>
      <Image src="/error.gif" alt="BŁĄD!" width="100" height="100" />
      <p>Wystąpił błąd podczas pobierania kursów.</p>
    </>
  )
}