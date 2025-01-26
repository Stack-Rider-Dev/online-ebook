import Image from 'next/image'

interface SocialProps extends React.ComponentPropsWithoutRef<"div"> {}

const SocialComponent = (props : SocialProps) => {
  return (
    <div 
     {...props}
    className={`${props.className}`}>
    <div className="flex  items-center  gap-6 cursor-pointer">
      <Image
        src="/assets/images/facebook.svg"
        alt="Facebook"
        width={24}
        height={24}
      />
      <Image
        src="/assets/images/instagram.svg"
        alt="Instagram"
        width={24}
        height={24}
      />
      <Image
        src="/assets/images/youtube.svg"
        alt="Twitter"
        width={24}
        height={24}
      />
    </div>
  </div>
  )
}

export default SocialComponent